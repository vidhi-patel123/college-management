from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_jwt_extended import JWTManager
from flask_smorest import Api

from sqlalchemy.orm import DeclarativeBase
# from flask_socketio import SocketIO

class Base(DeclarativeBase):
    pass


db = SQLAlchemy(model_class=Base)

migrate = Migrate()

jwt = JWTManager()

smorest_api = Api()


# db = SQLAlchemy()
# jwt = JWTManager()
# socketio = SocketIO(
#     cors_allowed_origins="*"
# )