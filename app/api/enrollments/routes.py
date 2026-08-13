from flask.views import MethodView
from flask_smorest import Blueprint, abort

from flask_jwt_extended import get_jwt_identity

from sqlalchemy import select

from ...extensions import db

from ...models import (
    User,
    TeachingAssignment,
    Enrollment,
)

from .schemas import (
    EnrollmentSchema,
    EnrollmentCreateSchema,
)

from ...auth import role_required


blp = Blueprint(
    "enrollments",
    __name__,
    url_prefix="/api/v1/enrollments",
    description="Student enrollments"
)


@blp.route("/")
class EnrollmentList(MethodView):

    @role_required(
        "student",
        "admin"
    )
    @blp.arguments(EnrollmentCreateSchema)
    @blp.response(
        201,
        EnrollmentSchema
    )
    def post(self, data):

        current_user_id = int(
            get_jwt_identity()
        )

        if (
            "student_id" in data
            and data["student_id"]
        ):

            if not self._is_admin():

                abort(
                    403,
                    message="Only admin can choose another student."
                )

            student_id = data["student_id"]

        else:

            student_id = current_user_id

        student_user = db.session.get(
            User,
            student_id
        )

        if not student_user:

            abort(
                404,
                message="Student not found."
            )

        if student_user.role != "student":

            abort(
                400,
                message="Selected user is not a student."
            )

        assignment = db.session.get(
            TeachingAssignment,
            data["teaching_assignment_id"]
        )

        if not assignment:

            abort(
                404,
                message="Teaching assignment not found."
            )

        existing = db.session.scalar(
            select(Enrollment).where(
                Enrollment.student_id == student_id,
                Enrollment.teaching_assignment_id
                == data["teaching_assignment_id"]
            )
        )

        if existing:

            abort(
                409,
                message="Student is already enrolled."
            )

        enrollment = Enrollment(
            student_id=student_id,
            teaching_assignment_id=data[
                "teaching_assignment_id"
            ],
            status="active"
        )

        db.session.add(enrollment)
        db.session.commit()

        return enrollment


    def _is_admin(self):

        user_id = int(
            get_jwt_identity()
        )

        user = db.session.get(
            User,
            user_id
        )

        return user and user.role == "admin"


@blp.route("/me")
class MyEnrollments(MethodView):

    @role_required("student")
    @blp.response(
        200,
        EnrollmentSchema(many=True)
    )
    def get(self):

        student_id = int(
            get_jwt_identity()
        )

        enrollments = db.session.scalars(
            select(Enrollment)
            .where(
                Enrollment.student_id == student_id
            )
            .order_by(
                Enrollment.id
            )
        ).all()

        return enrollments


@blp.route("/all")
class AllEnrollments(MethodView):

    @role_required("admin")
    @blp.response(
        200,
        EnrollmentSchema(many=True)
    )
    def get(self):

        enrollments = db.session.scalars(
            select(Enrollment).order_by(
                Enrollment.id
            )
        ).all()

        return enrollments


@blp.route(
    "/teaching/<int:assignment_id>"
)
class AssignmentStudents(MethodView):

    @role_required(
        "admin",
        "teacher"
    )
    @blp.response(
        200,
        EnrollmentSchema(many=True)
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

        current_user_id = int(
            get_jwt_identity()
        )

        current_user = db.session.get(
            User,
            current_user_id
        )

        if (
            current_user.role == "teacher"
            and assignment.teacher_id
            != current_user_id
        ):

            abort(
                403,
                message="You do not own this teaching assignment."
            )

        enrollments = db.session.scalars(
            select(Enrollment)
            .where(
                Enrollment.teaching_assignment_id
                == assignment_id
            )
        ).all()

        return enrollments