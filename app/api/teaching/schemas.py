from marshmallow import Schema, fields, validate

from ..teacher.schemas import TeacherSchema
from ..subjects.schemas import SubjectSchema


class TeachingAssignmentSchema(Schema):
    id = fields.Int(dump_only=True)

    academic_year = fields.Str()

    semester = fields.Int()

    teacher = fields.Nested(TeacherSchema)

    subject = fields.Nested(SubjectSchema)

class TeachingAssignmentCreateSchema(Schema):
    teacher_id = fields.Int(required=True)

    subject_id = fields.Int(required=True)

    academic_year = fields.Str(
        required=True,
        validate=validate.Length(min=4, max=20)
    )

    semester = fields.Int(
        required=True,
        validate=validate.Range(min=1, max=12)
    )