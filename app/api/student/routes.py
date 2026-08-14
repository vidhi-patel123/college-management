from flask.views import MethodView
from flask_smorest import Blueprint, abort

from flask_jwt_extended import get_jwt_identity

from sqlalchemy import select

from ...extensions import db

from ...models import (
    User,
    StudentProfile,
)

from .schemas import (
    StudentSchema,
    StudentUpdateSchema,
)

from ...auth import role_required


# ============================================================
# BLUEPRINT
# ============================================================

blp = Blueprint(
    "students",
    __name__,
    url_prefix="/api/v1/students",
    description="Students"
)


# ============================================================
# GET ALL STUDENTS
# ============================================================

@blp.route("/")
class StudentList(MethodView):

    @role_required(
        "admin",
        "teacher"
    )
    @blp.response(
        200,
        StudentSchema(many=True)
    )
    def get(self):

        students = db.session.scalars(
            select(StudentProfile)
            .order_by(
                StudentProfile.id
            )
        ).all()

        return students


# ============================================================
# GET CURRENT LOGGED-IN STUDENT
#
# GET:
# /api/v1/students/me
#
# Student can access ONLY their own profile.
# ============================================================

@blp.route("/me")
class MyStudentProfile(MethodView):

    @role_required("student")
    @blp.response(
        200,
        StudentSchema
    )
    def get(self):

        # ----------------------------------------------------
        # GET USER ID FROM JWT
        # ----------------------------------------------------

        identity = get_jwt_identity()

        try:

            current_user_id = int(identity)

        except (
            TypeError,
            ValueError
        ):

            abort(
                401,
                message="Invalid user identity."
            )


        # ----------------------------------------------------
        # FIND STUDENT PROFILE
        # ----------------------------------------------------

        student = db.session.scalar(
            select(StudentProfile)
            .where(
                StudentProfile.user_id
                == current_user_id
            )
        )


        # ----------------------------------------------------
        # PROFILE NOT FOUND
        # ----------------------------------------------------

        if not student:

            abort(
                404,
                message="Student profile not found."
            )


        # ----------------------------------------------------
        # RETURN PROFILE
        # ----------------------------------------------------

        return student


# ============================================================
# GET / UPDATE STUDENT
#
# GET:
# /api/v1/students/<student_id>
#
# PATCH:
# /api/v1/students/<student_id>
# ============================================================

@blp.route("/<int:student_id>")
class StudentDetail(MethodView):


    # ========================================================
    # GET STUDENT
    # ========================================================

    @role_required(
        "admin",
        "teacher",
        "student"
    )
    @blp.response(
        200,
        StudentSchema
    )
    def get(
        self,
        student_id
    ):

        # ----------------------------------------------------
        # FIND STUDENT
        # ----------------------------------------------------

        student = db.session.get(
            StudentProfile,
            student_id
        )


        if not student:

            abort(
                404,
                message="Student not found."
            )


        # ----------------------------------------------------
        # GET CURRENT USER
        # ----------------------------------------------------

        identity = get_jwt_identity()

        try:

            current_user_id = int(identity)

        except (
            TypeError,
            ValueError
        ):

            abort(
                401,
                message="Invalid user identity."
            )


        # ----------------------------------------------------
        # GET LOGGED-IN USER
        # ----------------------------------------------------

        logged_in_user = db.session.get(
            User,
            current_user_id
        )


        if not logged_in_user:

            abort(
                401,
                message="User not found."
            )


        # ----------------------------------------------------
        # STUDENT
        #
        # Student can only see their own profile.
        # ----------------------------------------------------

        if logged_in_user.role == "student":

            if student.user_id != current_user_id:

                abort(
                    403,
                    message=(
                        "You can only access your own profile."
                    )
                )


        # ----------------------------------------------------
        # ADMIN / TEACHER
        #
        # They can access any student profile.
        # ----------------------------------------------------

        return student


    # ========================================================
    # UPDATE STUDENT
    #
    # Only admin can update.
    # ========================================================

    @role_required("admin")
    @blp.arguments(
        StudentUpdateSchema
    )
    @blp.response(
        200,
        StudentSchema
    )
    def patch(
        self,
        data,
        student_id
    ):

        # ----------------------------------------------------
        # FIND STUDENT
        # ----------------------------------------------------

        student = db.session.get(
            StudentProfile,
            student_id
        )


        if not student:

            abort(
                404,
                message="Student not found."
            )


        # ====================================================
        # ROLL NUMBER
        # ====================================================

        if "roll_number" in data:

            existing = db.session.scalar(
                select(StudentProfile)
                .where(
                    StudentProfile.roll_number
                    == data["roll_number"],

                    StudentProfile.id
                    != student_id
                )
            )


            if existing:

                abort(
                    409,
                    message="Roll number already exists."
                )


            student.roll_number = (
                data["roll_number"]
            )


        # ====================================================
        # COURSE
        # ====================================================

        if "course" in data:

            student.course = (
                data["course"]
            )


        # ====================================================
        # SEMESTER
        # ====================================================

        if "semester" in data:

            student.semester = (
                data["semester"]
            )


        # ====================================================
        # SAVE
        # ====================================================

        db.session.commit()


        # ====================================================
        # RETURN UPDATED STUDENT
        # ====================================================

        return student