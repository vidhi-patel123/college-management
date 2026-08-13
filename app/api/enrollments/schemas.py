from marshmallow import Schema, fields, validate
from ..student.schemas import StudentSchema
from ..teaching.schemas import TeachingAssignmentSchema


class EnrollmentSchema(Schema):
    id = fields.Int(dump_only=True)

    enrolled_at = fields.DateTime(dump_only=True)

    status = fields.Str()

    student = fields.Nested(StudentSchema)

    teaching_assignment = fields.Nested(
        TeachingAssignmentSchema
    )

class EnrollmentCreateSchema(Schema):
    teaching_assignment_id = fields.Int(
        required=True
    )

    student_id = fields.Int()
