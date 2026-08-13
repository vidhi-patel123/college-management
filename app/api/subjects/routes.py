from flask.views import MethodView
from flask_smorest import Blueprint, abort

from sqlalchemy import select

from ...extensions import db
from ...models import Subject

from .schemas import (
    SubjectSchema,
    SubjectCreateSchema,
    SubjectUpdateSchema,
)

from ...auth import role_required


blp = Blueprint(
    "subjects",
    __name__,
    url_prefix="/api/v1/subjects",
    description="Subject management"
)


@blp.route("/")
class SubjectList(MethodView):

    @role_required("admin")
    @blp.arguments(SubjectCreateSchema)
    @blp.response(201, SubjectSchema)
    def post(self, data):

        existing = db.session.scalar(
            select(Subject).where(
                Subject.code == data["code"]
            )
        )

        if existing:

            abort(
                409,
                message="Subject code already exists."
            )

        subject = Subject(
            code=data["code"],
            name=data["name"],
            credits=data["credits"]
        )

        db.session.add(subject)
        db.session.commit()

        return subject

    @role_required(
        "admin",
        "teacher",
        "student"
    )
    @blp.response(
        200,
        SubjectSchema(many=True)
    )
    def get(self):

        subjects = db.session.scalars(
            select(Subject).order_by(
                Subject.code
            )
        ).all()

        return subjects


@blp.route("/<int:subject_id>")
class SubjectDetail(MethodView):

    @role_required(
        "admin",
        "teacher",
        "student"
    )
    @blp.response(200, SubjectSchema)
    def get(self, subject_id):

        subject = db.session.get(
            Subject,
            subject_id
        )

        if not subject:

            abort(
                404,
                message="Subject not found."
            )

        return subject

    @role_required("admin")
    @blp.arguments(SubjectUpdateSchema)
    @blp.response(200, SubjectSchema)
    def patch(self, data, subject_id):

        subject = db.session.get(
            Subject,
            subject_id
        )

        if not subject:

            abort(
                404,
                message="Subject not found."
            )

        if "code" in data:
            subject.code = data["code"]

        if "name" in data:
            subject.name = data["name"]

        if "credits" in data:
            subject.credits = data["credits"]

        db.session.commit()

        return subject

    @role_required("admin")
    @blp.response(204)
    def delete(self, subject_id):

        subject = db.session.get(
            Subject,
            subject_id
        )

        if not subject:

            abort(
                404,
                message="Subject not found."
            )

        db.session.delete(subject)
        db.session.commit()

        return "", 204