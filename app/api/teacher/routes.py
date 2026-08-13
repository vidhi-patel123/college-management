from flask.views import MethodView
from flask_smorest import Blueprint, abort

from sqlalchemy import select

from ...extensions import db
from ...models import TeacherProfile

from .schemas import (
    TeacherSchema,
    TeacherUpdateSchema,
)

from ...auth import role_required


blp = Blueprint(
    "teachers",
    __name__,
    url_prefix="/api/v1/teachers",
    description="Teachers"
)


@blp.route("/")
class TeacherList(MethodView):

    @role_required("admin")
    @blp.response(
        200,
        TeacherSchema(many=True)
    )
    def get(self):

        teachers = db.session.scalars(
            select(TeacherProfile).order_by(
                TeacherProfile.id
            )
        ).all()

        return teachers


@blp.route("/<int:teacher_id>")
class TeacherDetail(MethodView):

    @role_required("admin", "teacher")
    @blp.response(200, TeacherSchema)
    def get(self, teacher_id):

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

    @role_required("admin")
    @blp.arguments(TeacherUpdateSchema)
    @blp.response(200, TeacherSchema)
    def patch(self, data, teacher_id):

        teacher = db.session.get(
            TeacherProfile,
            teacher_id
        )

        if not teacher:

            abort(
                404,
                message="Teacher not found."
            )

        if "employee_id" in data:

            existing = db.session.scalar(
                select(TeacherProfile).where(
                    TeacherProfile.employee_id == data["employee_id"],
                    TeacherProfile.id != teacher_id
                )
            )

            if existing:

                abort(
                    409,
                    message="Employee ID already exists."
                )

            teacher.employee_id = data["employee_id"]

        if "department" in data:
            teacher.department = data["department"]

        db.session.commit()

        return teacher