from flask import Flask
from datetime import timedelta
from flask_cors import CORS
from config import Config

from .extensions import (
    db,
    migrate,
    jwt,
    smorest_api,
)


def create_app():

    app = Flask(__name__)

    app.config.from_object(Config)

    # JWT
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(
        hours=2
    )

    # Extensions
    db.init_app(app)

    migrate.init_app(
        app,
        db
    )

    jwt.init_app(app)

    smorest_api.init_app(app)

    CORS(
        app,
        resources={
            r"/api/*": {
                "origins": [
                    "http://localhost:5173",
                    "http://127.0.0.1:5173",
                ]
            }
        },
        supports_credentials=True,
        allow_headers=[
            "Content-Type",
            "Authorization",
        ],
        methods=[
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS",
        ],
    )


    # Import models
    from . import models

    # Import API blueprints
    from .api.auth.routes import blp as auth_blp
    from .api.users.routes import blp as users_blp
    from .api.student.routes import blp as student_blp
    from .api.teacher.routes import blp as teacher_blp
    from .api.subjects.routes import blp as subjects_blp
    from .api.teaching.routes import blp as teaching_blp
    from .api.enrollments.routes import blp as enrollments_blp

    # Register API blueprints
    smorest_api.register_blueprint(
        auth_blp
    )

    smorest_api.register_blueprint(
        users_blp
    )

    smorest_api.register_blueprint(
        student_blp
    )

    smorest_api.register_blueprint(
        teacher_blp
    )

    smorest_api.register_blueprint(
        subjects_blp
    )

    smorest_api.register_blueprint(
        teaching_blp
    )

    smorest_api.register_blueprint(
        enrollments_blp
    )

    # CLI commands
    from .commands import register_commands

    register_commands(app)

    @app.get("/")
    def index():

        return {
            "message": "College Management API is running"
        }

    @app.get("/health")
    def health():

        return {
            "status": "healthy"
        }

    return app