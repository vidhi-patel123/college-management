from flask.views import MethodView
from flask_smorest import Blueprint, abort

from flask_jwt_extended import (
    create_access_token,
    get_jwt_identity,
    jwt_required,
)

from werkzeug.security import (
    generate_password_hash,
    check_password_hash,
)

from sqlalchemy import select

from ...extensions import db
from ...models import User, StudentProfile

from .schemas import (
    LoginSchema,
    RegisterSchema,
    TokenSchema,
)

from ..users.schemas import UserSchema


blp = Blueprint(
    "auth",
    __name__,
    url_prefix="/api/v1/auth",
    description="Authentication"
)


@blp.route("/register")
class Register(MethodView):

    @blp.arguments(RegisterSchema)
    @blp.response(201, UserSchema)
    def post(self, data):

        existing_user = db.session.scalar(
            select(User).where(
                User.username == data["username"]
            )
        )

        if existing_user:
            abort(
                409,
                message="Username already exists."
            )

        existing_email = db.session.scalar(
            select(User).where(
                User.email == data["email"]
            )
        )

        if existing_email:
            abort(
                409,
                message="Email already exists."
            )

        existing_roll = db.session.scalar(
            select(StudentProfile).where(
                StudentProfile.roll_number
                == data["roll_number"]
            )
        )

        if existing_roll:
            abort(
                409,
                message="Roll number already exists."
            )

        user = User(
            username=data["username"],
            email=data["email"],
            password_hash=generate_password_hash(
                data["password"]
            ),
            role="student"
        )

        db.session.add(user)
        db.session.flush()

        student = StudentProfile(
            user_id=user.id,
            roll_number=data["roll_number"],
            course=data["course"],
            semester=data["semester"]
        )

        db.session.add(student)
        db.session.commit()

        return user


@blp.route("/login")
class Login(MethodView):

    @blp.arguments(LoginSchema)
    @blp.response(200, TokenSchema)
    def post(self, data):

        user = db.session.scalar(
            select(User).where(
                User.username == data["username"]
            )
        )

        if not user:
            abort(
                401,
                message="Invalid username or password."
            )

        if not check_password_hash(
            user.password_hash,
            data["password"]
        ):
            abort(
                401,
                message="Invalid username or password."
            )

        if not user.is_active:
            abort(
                403,
                message="Your account has been deactivated. Please contact the administrator."
            )

        access_token = create_access_token(
            identity=str(user.id),
            additional_claims={
                "role": user.role
            }
        )

        return {
            "access_token": access_token
        }


@blp.route("/me")
class Me(MethodView):

    @jwt_required()
    @blp.response(200, UserSchema)
    def get(self):

        user_id = get_jwt_identity()

        user = db.session.get(
            User,
            int(user_id)
        )

        if not user:
            abort(
                404,
                message="User not found."
            )

        return user