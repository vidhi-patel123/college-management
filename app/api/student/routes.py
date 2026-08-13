from flask.views import MethodView
from flask_smorest import Blueprint, abort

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


@blp.route("/")
class StudentList(MethodView):

    @role_required("admin", "teacher")
    @blp.response(
        200,
        StudentSchema(many=True)
    )
    def get(self):

        students = db.session.scalars(
            select(StudentProfile).order_by(
                StudentProfile.id
            )
        ).all()

        return students


@blp.route("/<int:student_id>")
class StudentDetail(MethodView):

    @role_required("admin", "teacher", "student")
    @blp.response(200, StudentSchema)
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

        return student

    @role_required("admin")
    @blp.arguments(StudentUpdateSchema)
    @blp.response(200, StudentSchema)
    def patch(self, data, student_id):

        student = db.session.get(
            StudentProfile,
            student_id
        )

        if not student:

            abort(
                404,
                message="Student not found."
            )

        if "roll_number" in data:

            existing = db.session.scalar(
                select(StudentProfile).where(
                    StudentProfile.roll_number == data["roll_number"],
                    StudentProfile.id != student_id
                )
            )

            if existing:

                abort(
                    409,
                    message="Roll number already exists."
                )

            student.roll_number = data["roll_number"]

        if "course" in data:
            student.course = data["course"]

        if "semester" in data:
            student.semester = data["semester"]

        db.session.commit()

        return student