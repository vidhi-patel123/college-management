from marshmallow import Schema, fields, validate


class UserSchema(Schema):

    id = fields.Int(
        dump_only=True
    )

    username = fields.Str()

    email = fields.Email()

    role = fields.Str()

    is_active = fields.Bool()

    created_at = fields.DateTime(
        dump_only=True
    )


class CreateUserSchema(Schema):

    username = fields.Str(
        required=True,
        validate=validate.Length(
            min=3,
            max=80
        )
    )

    email = fields.Email(
        required=True
    )

    password = fields.Str(
        required=True,
        load_only=True,
        validate=validate.Length(
            min=6
        )
    )

    role = fields.Str(
        required=True,
        validate=validate.OneOf(
            ["student", "teacher"]
        )
    )

    employee_id = fields.Str()
    
    department = fields.Str()

    roll_number = fields.Str()

    course = fields.Str()

    semester = fields.Int(
        validate=validate.Range(
            min=1,
            max=12
        )
    )

class UpdateUserSchema(Schema):

    username = fields.Str(
        validate=validate.Length(
            min=3,
            max=80
        )
    )

    email = fields.Email()

    password = fields.Str(
        load_only=True,
        validate=validate.Length(
            min=6
        )
    )

    is_active = fields.Bool()

    roll_number = fields.Str()

    course = fields.Str()

    semester = fields.Int(
        validate=validate.Range(
            min=1,
            max=12
        )
    )

    employee_id = fields.Str()

    department = fields.Str()