from marshmallow import Schema, fields, validate


class LoginSchema(Schema):

    username = fields.Str(
        required=True
    )

    password = fields.Str(
        required=True,
        load_only=True
    )


class RegisterSchema(Schema):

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

    roll_number = fields.Str(
        required=True
    )

    course = fields.Str(
        required=True
    )

    semester = fields.Int(
        required=True,
        validate=validate.Range(
            min=1,
            max=12
        )
    )


class TokenSchema(Schema):

    access_token = fields.Str()