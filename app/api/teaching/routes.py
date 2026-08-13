from flask.views import MethodView
from flask_smorest import Blueprint, abort

from sqlalchemy import select

from ...extensions import db

from ...models import (
    User,
    Subject,
    TeacherProfile,
    TeachingAssignment,
)

from .schemas import (
    TeachingAssignmentSchema,
    TeachingAssignmentCreateSchema,
)

from ...auth import role_required


blp = Blueprint(
    "teaching",
    __name__,
    url_prefix="/api/v1/teaching-assignments",
    description="Teacher and subject assignments"
)


@blp.route("/")
class TeachingAssignmentList(MethodView):

    @role_required("admin")
    @blp.arguments(TeachingAssignmentCreateSchema)
    @blp.response(201, TeachingAssignmentSchema)
    def post(self, data):

        teacher_user = db.session.get(
            User,
            data["teacher_id"]
        )

        if not teacher_user:

            abort(
                404,
                message="Teacher user not found."
            )

        if teacher_user.role != "teacher":

            abort(
                400,
                message="Selected user is not a teacher."
            )

        teacher = db.session.scalar(
            select(TeacherProfile).where(
                TeacherProfile.user_id
                == data["teacher_id"]
            )
        )

        if not teacher:

            abort(
                404,
                message="Teacher profile not found."
            )

        subject = db.session.get(
            Subject,
            data["subject_id"]
        )

        if not subject:

            abort(
                404,
                message="Subject not found."
            )

        existing = db.session.scalar(
            select(TeachingAssignment).where(
                TeachingAssignment.teacher_id
                == data["teacher_id"],
                TeachingAssignment.subject_id
                == data["subject_id"],
                TeachingAssignment.academic_year
                == data["academic_year"],
                TeachingAssignment.semester
                == data["semester"]
            )
        )

        if existing:

            abort(
                409,
                message="This teacher is already assigned to this subject."
            )

        assignment = TeachingAssignment(
            teacher_id=data["teacher_id"],
            subject_id=data["subject_id"],
            academic_year=data["academic_year"],
            semester=data["semester"]
        )

        db.session.add(assignment)
        db.session.commit()

        return assignment


    @role_required(
        "admin",
        "teacher",
        "student"
    )
    @blp.response(
        200,
        TeachingAssignmentSchema(many=True)
    )
    def get(self):

        assignments = db.session.scalars(
            select(TeachingAssignment).order_by(
                TeachingAssignment.id
            )
        ).all()

        return assignments


@blp.route("/<int:assignment_id>")
class TeachingAssignmentDetail(MethodView):

    @role_required(
        "admin",
        "teacher",
        "student"
    )
    @blp.response(
        200,
        TeachingAssignmentSchema
    )
    def get(self, assignment_id):

        assignment = db.session.get(
            TeachingAssignment,
            assignment_id
        )

        if not assignment:

            abort(
                404,
                message="Teaching assignment not found."
            )

        return assignment


    @role_required("admin")
    @blp.response(204)
    def delete(self, assignment_id):

        assignment = db.session.get(
            TeachingAssignment,
            assignment_id
        )

        if not assignment:

            abort(
                404,
                message="Teaching assignment not found."
            )

        db.session.delete(assignment)
        db.session.commit()

        return "", 204