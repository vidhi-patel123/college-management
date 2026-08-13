from marshmallow import Schema, fields, validate

class SubjectSchema(Schema):
    id = fields.Int(dump_only=True)
    code = fields.Str()
    name = fields.Str()
    credits = fields.Int()

class SubjectCreateSchema(Schema):
    code = fields.Str(
        required=True,
        validate=validate.Length(min=2, max=30)
    )

    name = fields.Str(
        required=True,
        validate=validate.Length(min=2, max=100)
    )

    credits = fields.Int(
        required=True,
        validate=validate.Range(min=1, max=10)
    )

class SubjectUpdateSchema(Schema):
    code = fields.Str()
    name = fields.Str()
    credits = fields.Int(
        validate=validate.Range(min=1, max=10)
    )
