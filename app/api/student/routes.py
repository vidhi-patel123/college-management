from flask.views import MethodView
from flask_smorest import Blueprint, abort

from flask_jwt_extended import get_jwt_identity

from sqlalchemy import select

from ...extensions import db
from ...models import StudentProfile

from .schemas import (
    StudentSchema,
    StudentUpdateSchema,
)

from ...auth import role_required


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

    @role_required("admin", "teacher")
    @blp.response(
        200,
        StudentSchema(many=True)
    )
    def get(self):

        students = db.session.scalars(
            select(StudentProfile)
            .order_by(StudentProfile.id)
        ).all()

        return students


# ============================================================
# GET CURRENT LOGGED-IN STUDENT
# ============================================================

@blp.route("/me")
class MyStudentProfile(MethodView):

    @role_required("student")
    @blp.response(
        200,
        StudentSchema
    )
    def get(self):

        # JWT identity contains User.id
        current_user_id = int(
            get_jwt_identity()
        )

        # Find StudentProfile belonging to
        # the logged-in User
        student = db.session.scalar(
            select(StudentProfile)
            .where(
                StudentProfile.user_id
                == current_user_id
            )
        )

        if not student:

            abort(
                404,
                message="Student profile not found."
            )

        return student


# ============================================================
# GET / UPDATE STUDENT BY STUDENT PROFILE ID
# ============================================================

@blp.route("/<int:student_id>")
class StudentDetail(MethodView):

    # --------------------------------------------------------
    # GET STUDENT
    # --------------------------------------------------------

    @role_required(
        "admin",
        "teacher",
        "student"
    )
    @blp.response(
        200,
        StudentSchema
    )
    def get(self, student_id):

        student = db.session.get(
            StudentProfile,
            student_id
        )

        if not student:

            abort(
                404,
                message="Student not found."
            )

        current_user_id = int(
            get_jwt_identity()
        )

        # Get role from the StudentProfile relationship
        current_user = student.user

        # If logged-in user is a student,
        # they should only access their own profile.
        if (
            current_user_id != student.user_id
        ):

            # We need to check whether the
            # logged-in user is admin/teacher.
            from ...models import User

            logged_in_user = db.session.get(
                User,
                current_user_id
            )

            if not logged_in_user:

                abort(
                    401,
                    message="User not found."
                )

            if logged_in_user.role not in (
                "admin",
                "teacher"
            ):

                abort(
                    403,
                    message="You can only access your own profile."
                )

        return student


    # --------------------------------------------------------
    # PATCH STUDENT
    # --------------------------------------------------------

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

        student = db.session.get(
            StudentProfile,
            student_id
        )

        if not student:

            abort(
                404,
                message="Student not found."
            )

        # ------------------------------------------
        # Roll Number
        # ------------------------------------------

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

        # ------------------------------------------
        # Course
        # ------------------------------------------

        if "course" in data:

            student.course = data["course"]

        # ------------------------------------------
        # Semester
        # ------------------------------------------

        if "semester" in data:

            student.semester = data["semester"]

        db.session.commit()

        return student