from marshmallow import Schema, fields

from ..users.schemas import UserSchema


class TeacherSchema(Schema):

    id = fields.Int(
        dump_only=True
    )

    employee_id = fields.Str()

    department = fields.Str()

    user = fields.Nested(
        UserSchema,
        only=(
            "id",
            "username",
            "email",
            "role"
        )
    )


class TeacherUpdateSchema(Schema):

    employee_id = fields.Str()

    department = fields.Str()