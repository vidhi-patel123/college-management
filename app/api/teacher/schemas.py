from marshmallow import Schema, fields, validate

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
            "role",
            "is_active"
        )
    )

class TeacherCreateSchema(Schema):

    username = fields.Str(
        required=True
    )

    email = fields.Email(
        required=True
    )

    password = fields.Str(
        required=True,
        load_only=True,
        validate=validate.Length(min=6)
    )

    employee_id = fields.Str(
        required=True
    )

    department = fields.Str(
        required=True
    )

class TeacherUpdateSchema(Schema):

    employee_id = fields.Str()

    department = fields.Str()