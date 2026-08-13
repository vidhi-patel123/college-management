import os

from dotenv import load_dotenv
from datetime import timedelta


load_dotenv()


class Config:

    SECRET_KEY = os.getenv(
        "SECRET_KEY",
        "dev-secret-key"
    )

    JWT_SECRET_KEY = os.getenv(
        "JWT_SECRET_KEY",
        "dev-jwt-secret-key"
    )

    JWT_ACCESS_TOKEN_EXPIRES = timedelta(
        hours=2
    )

    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    API_TITLE = "College Management API"

    API_VERSION = "v1"

    OPENAPI_VERSION = "3.0.3"

    OPENAPI_URL_PREFIX = "/docs"

    OPENAPI_SWAGGER_UI_PATH = "/swagger-ui"

    OPENAPI_SWAGGER_UI_URL = (
        "https://cdn.jsdelivr.net/npm/swagger-ui-dist/"
    )

    API_SPEC_OPTIONS = {
        "components": {
            "securitySchemes": {
                "bearerAuth": {
                    "type": "http",
                    "scheme": "bearer",
                    "bearerFormat": "JWT"
                }
            }
        }
    }