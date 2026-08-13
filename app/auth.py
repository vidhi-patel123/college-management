from functools import wraps

from flask_smorest import abort
from flask_jwt_extended import(
    get_jwt,
    get_jwt_identity,
    verify_jwt_in_request,
)

from .extensions import db
from .models import User

def get_current_user():
    user_id = get_jwt_identity()

    if not user_id:
        return None

    return db.session.get(User, int(user_id))


def role_required(*allowed_roles):
    def decorator(function):
        @wraps(function)
        def wrapper(*args, **kwargs):

            verify_jwt_in_request()

            claims = get_jwt()

            role = claims.get("role")

            if role not in allowed_roles:
                abort(
                    403,
                    message="You do not have permission for this operation."
                )

            return function(*args, **kwargs)

        return wrapper

    return decorator

