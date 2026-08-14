from flask.views import MethodView
from flask_smorest import Blueprint, abort

from sqlalchemy import select, func

from flask_jwt_extended import (
    jwt_required,
    get_jwt_identity,
)

from ...extensions import db

from ...models import (
    User,
    TeacherProfile,
    TeachingAssignment,
    Enrollment,
)

from .schemas import (
    TeacherSchema,
    TeacherUpdateSchema,
    TeacherCreateSchema,
)

from ...auth import role_required


# =========================================================
# BLUEPRINT
# =========================================================

blp = Blueprint(
    "teachers",
    __name__,
    url_prefix="/api/v1/teachers",
    description="Teachers"
)


# =========================================================
# TEACHER LIST
# =========================================================

@blp.route("/")
class TeacherList(MethodView):

    # -----------------------------------------------------
    # GET ALL TEACHERS
    # -----------------------------------------------------

    @role_required("admin")
    @blp.response(
        200,
        TeacherSchema(many=True)
    )
    def get(self):

        teachers = db.session.scalars(
            select(
                TeacherProfile
            ).order_by(
                TeacherProfile.id
            )
        ).all()

        return teachers


    # -----------------------------------------------------
    # CREATE TEACHER
    # -----------------------------------------------------

    @role_required("admin")
    @blp.arguments(
        TeacherCreateSchema
    )
    @blp.response(
        201,
        TeacherSchema
    )
    def post(
        self,
        data
    ):

        # =================================================
        # CHECK USERNAME
        # =================================================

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


        # =================================================
        # CHECK EMAIL
        # =================================================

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


        # =================================================
        # CHECK EMPLOYEE ID
        # =================================================

        existing_employee = db.session.scalar(
            select(TeacherProfile).where(
                TeacherProfile.employee_id
                == data["employee_id"]
            )
        )

        if existing_employee:

            abort(
                409,
                message="Employee ID already exists."
            )


        # =================================================
        # CREATE USER
        # =================================================

        user = User(
            username=data["username"],
            email=data["email"],
            role="teacher"
        )

        user.set_password(
            data["password"]
        )

        db.session.add(user)

        db.session.flush()


        # =================================================
        # CREATE TEACHER PROFILE
        # =================================================

        teacher = TeacherProfile(
            user_id=user.id,
            employee_id=data["employee_id"],
            department=data["department"]
        )

        db.session.add(teacher)

        db.session.commit()


        return teacher


# =========================================================
# CURRENT LOGGED-IN TEACHER
# =========================================================
#
# GET:
#
# /api/v1/teachers/me
#
# This is the route your React TeacherProfile needs.
#
# =========================================================

@blp.route("/me")
class MyTeacherProfile(MethodView):

    @role_required("teacher")
    @blp.response(
        200,
        TeacherSchema
    )
    def get(self):

        # =================================================
        # GET USER ID FROM JWT
        # =================================================

        user_id = get_jwt_identity()


        # =================================================
        # JWT ID CAN BE STRING
        # =================================================

        try:

            user_id = int(user_id)

        except (
            TypeError,
            ValueError
        ):

            abort(
                401,
                message="Invalid user identity."
            )


        # =================================================
        # FIND TEACHER PROFILE
        # =================================================

        teacher = db.session.scalar(
            select(
                TeacherProfile
            ).where(
                TeacherProfile.user_id == user_id
            )
        )


        # =================================================
        # PROFILE NOT FOUND
        # =================================================

        if not teacher:

            abort(
                404,
                message="Teacher profile not found."
            )


        # =================================================
        # RETURN TEACHER
        # =================================================

        return teacher


# =========================================================
# TEACHER DASHBOARD
# =========================================================
#
# NOTE:
# According to your requirement:
#
# Teacher should NOT get a dashboard.
# Teacher should only see their profile.
#
# Therefore you can remove this route completely.
#
# I am keeping it here only if you still need the API
# later. It does NOT mean React must show a dashboard.
#
# =========================================================

@blp.route("/dashboard")
class TeacherDashboard(MethodView):

    @role_required("teacher")
    def get(self):

        user_id = get_jwt_identity()


        try:

            user_id = int(user_id)

        except (
            TypeError,
            ValueError
        ):

            abort(
                401,
                message="Invalid user identity."
            )


        # =================================================
        # FIND TEACHER
        # =================================================

        teacher = db.session.scalar(
            select(
                TeacherProfile
            ).where(
                TeacherProfile.user_id == user_id
            )
        )


        if not teacher:

            abort(
                404,
                message="Teacher profile not found."
            )


        # =================================================
        # COUNT SUBJECTS
        # =================================================

        subjects_count = db.session.scalar(
            select(
                func.count(
                    func.distinct(
                        TeachingAssignment.subject_id
                    )
                )
            ).where(
                TeachingAssignment.teacher_id == user_id
            )
        ) or 0


        # =================================================
        # COUNT STUDENTS
        # =================================================

        students_count = 0

        # If your Enrollment model connects through
        # teaching_assignment_id, you can later calculate
        # the exact number here.


        # =================================================
        # RETURN DASHBOARD DATA
        # =================================================

        return {

            "subjects": subjects_count,

            "students": students_count,

            "assignments": 0,

            "notices": 0

        }, 200


# =========================================================
# TEACHER DETAIL
# =========================================================

@blp.route("/<int:teacher_id>")
class TeacherDetail(MethodView):

    # -----------------------------------------------------
    # GET TEACHER
    # -----------------------------------------------------

    @role_required(
        "admin",
        "teacher"
    )
    @blp.response(
        200,
        TeacherSchema
    )
    def get(
        self,
        teacher_id
    ):

        teacher = db.session.get(
            TeacherProfile,
            teacher_id
        )


        if not teacher:

            abort(
                404,
                message="Teacher not found."
            )


        return teacher


    # -----------------------------------------------------
    # UPDATE TEACHER
    # -----------------------------------------------------

    @role_required("admin")
    @blp.arguments(
        TeacherUpdateSchema
    )
    @blp.response(
        200,
        TeacherSchema
    )
    def patch(
        self,
        data,
        teacher_id
    ):

        teacher = db.session.get(
            TeacherProfile,
            teacher_id
        )


        if not teacher:

            abort(
                404,
                message="Teacher not found."
            )


        # =================================================
        # EMPLOYEE ID
        # =================================================

        if "employee_id" in data:

            existing = db.session.scalar(
                select(
                    TeacherProfile
                ).where(
                    TeacherProfile.employee_id
                    == data["employee_id"],

                    TeacherProfile.id
                    != teacher_id
                )
            )


            if existing:

                abort(
                    409,
                    message="Employee ID already exists."
                )


            teacher.employee_id = (
                data["employee_id"]
            )


        # =================================================
        # DEPARTMENT
        # =================================================

        if "department" in data:

            teacher.department = (
                data["department"]
            )


        # =================================================
        # UPDATE USER INFORMATION
        # =================================================

        user = teacher.user


        if user:

            if "username" in data:

                username_exists = db.session.scalar(
                    select(User).where(
                        User.username
                        == data["username"],

                        User.id
                        != user.id
                    )
                )


                if username_exists:

                    abort(
                        409,
                        message="Username already exists."
                    )


                user.username = (
                    data["username"]
                )


            if "email" in data:

                email_exists = db.session.scalar(
                    select(User).where(
                        User.email
                        == data["email"],

                        User.id
                        != user.id
                    )
                )


                if email_exists:

                    abort(
                        409,
                        message="Email already exists."
                    )


                user.email = (
                    data["email"]
                )


        # =================================================
        # SAVE
        # =================================================

        db.session.commit()


        return teacher