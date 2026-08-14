from marshmallow import Schema, fields, validate

from ..users.schemas import UserSchema


class StudentSchema(Schema):

    id = fields.Int(
        dump_only=True
    )

    roll_number = fields.Str()

    course = fields.Str()

    semester = fields.Int(
        validate=validate.Range(
            min=1,
            max=12
        )
    )

    user = fields.Nested(
        UserSchema,
        only=(
            "id",
            "username",
            "email",
            "role",
            "is_active"
        )
    )


class StudentUpdateSchema(Schema):

    roll_number = fields.Str()

    course = fields.Str()

    semester = fields.Int(
        validate=validate.Range(
            min=1,
            max=12
        )
    )