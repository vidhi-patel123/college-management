from flask.views import MethodView
from flask_smorest import Blueprint, abort

from sqlalchemy import select

from werkzeug.security import generate_password_hash
from flask_jwt_extended import get_jwt_identity
from ...extensions import db
from ...models import (
    User,
    StudentProfile,
    TeacherProfile,
)

from .schemas import (
    CreateUserSchema,
    UpdateUserSchema,
    UserSchema,
)

from ...auth import role_required


blp = Blueprint(
    "users",
    __name__,
    url_prefix="/api/v1/users",
    description="User management"
)


@blp.route("/")
class UserList(MethodView):

    @role_required("admin")
    @blp.arguments(CreateUserSchema)
    @blp.response(201, UserSchema)
    def post(self, data):

        if data["role"] == "student":

            required_fields = [
                "roll_number",
                "course",
                "semester"
            ]

            for field in required_fields:

                if not data.get(field):

                    abort(
                        400,
                        message=f"{field} is required for student."
                    )

            if data["role"] == "teacher":

                if not data.get("employee_id"):
                    abort(
                        400,
                        message="employee_id is required for teacher."
                    )

            for field in required_fields:

                if not data.get(field):

                    abort(
                        400,
                        message=f"{field} is required for teacher."
                    )

        existing = db.session.scalar(
            select(User).where(
                User.username == data["username"]
            )
        )

        if existing:
            abort(
                409,
                message="Username already exists."
            )

        existing = db.session.scalar(
            select(User).where(
                User.email == data["email"]
            )
        )

        if existing:
            abort(
                409,
                message="Email already exists."
            )

        user = User(
            username=data["username"],
            email=data["email"],
            password_hash=generate_password_hash(
                data["password"]
            ),
            role=data["role"]
        )

        db.session.add(user)
        db.session.flush()

        if data["role"] == "student":

            profile = StudentProfile(
                user_id=user.id,
                roll_number=data["roll_number"],
                course=data["course"],
                semester=data["semester"]
            )

            db.session.add(profile)

        elif data["role"] == "teacher":

            profile = TeacherProfile(
                user_id=user.id,
                employee_id=data["employee_id"],
                department=data["department"]
            )

            db.session.add(profile)

        db.session.commit()

        return user


@blp.route("/all")
class AllUsers(MethodView):

    @role_required("admin")
    @blp.response(
        200,
        UserSchema(many=True)
    )
    def get(self):

        users = db.session.scalars(
            select(User).order_by(User.id)
        ).all()

        return users


@blp.route("/<int:user_id>")
class UserDetail(MethodView):

    @role_required("admin")
    @blp.arguments(UpdateUserSchema)
    @blp.response(200, UserSchema)
    def patch(self, data, user_id):

        user = db.session.get(
            User,
            user_id
        )

        if not user:

            abort(
                404,
                message="User not found."
            )

        if "username" in data:

            existing = db.session.scalar(
                select(User).where(
                    User.username == data["username"],
                    User.id != user_id
                )
            )

            if existing:

                abort(
                    409,
                    message="Username already exists."
                )

            user.username = data["username"]

        if "email" in data:

            existing = db.session.scalar(
                select(User).where(
                    User.email == data["email"],
                    User.id != user_id
                )
            )

            if existing:

                abort(
                    409,
                    message="Email already exists."
                )

            user.email = data["email"]

        if "password" in data:

            user.password_hash = generate_password_hash(
                data["password"]
            )

        if "is_active" in data:

            # Admin cannot deactivate itself
            current_user_id = int(get_jwt_identity())

            if current_user_id == user_id:
                abort(
                    400,
                    message="You cannot deactivate your own account."
                )

            user.is_active = data["is_active"]

        if user.role == "student":

            profile = db.session.scalar(
                select(StudentProfile).where(
                    StudentProfile.user_id == user.id
                )
            )

            if profile:

                if "roll_number" in data:
                    profile.roll_number = data["roll_number"]

                if "course" in data:
                    profile.course = data["course"]

                if "semester" in data:
                    profile.semester = data["semester"]

        if user.role == "teacher":

            profile = db.session.scalar(
                select(TeacherProfile).where(
                    TeacherProfile.user_id == user.id
                )
            )

            if profile:

                if "employee_id" in data:
                    profile.employee_id = data["employee_id"]

                if "department" in data:
                    profile.department = data["department"]

        db.session.commit()

        return user

    @role_required("admin")
    def delete(self, user_id):

        user = db.session.get(
            User,
            user_id
        )

        if not user:
            abort(
                404,
                message="User not found."
            )

        if user.role != "student":
            abort(
                400,
                message="Only students can be removed here."
            )

        db.session.delete(user)

        db.session.commit()

        return {
            "message": "Student removed successfully."
        }, 200


@blp.route("/<int:user_id>/status")
class UserStatus(MethodView):

    @role_required("admin")
    @blp.response(200, UserSchema)
    def patch(self, user_id):

        user = db.session.get(
            User,
            user_id
        )

        if not user:
            abort(
                404,
                message="User not found."
            )

        if user.role not in ("student", "teacher"):
            abort(
                400,
                message="Only students and teachers can be activated or deactivated here."
            )

        user.is_active = not user.is_active

        db.session.commit()

        return user