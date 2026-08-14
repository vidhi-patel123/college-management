from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from .user import User
    from .teaching_assignment import TeachingAssignment

from datetime import datetime, timezone

from sqlalchemy import(
    String,
    Integer,
    ForeignKey,
    DateTime,
    CheckConstraint,
    UniqueConstraint,
)

from sqlalchemy.orm import Mapped, mapped_column, relationship
from ..extensions import db

class TeacherProfile(db.Model):
    __tablename__ = "teacher_profiles"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False
    )

    employee_id: Mapped[str] = mapped_column(
        String(50),
        unique=True,
        nullable=False
    )

    department: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    user: Mapped["User"] = relationship(
        back_populates="teacher_profile"
    )

    teaching_assignments: Mapped[
        list["TeachingAssignment"]
    ] = relationship(
        "TeachingAssignment",
        primaryjoin="TeacherProfile.user_id == foreign(TeachingAssignment.teacher_id)",
        foreign_keys="TeachingAssignment.teacher_id",
        back_populates="teacher",
        cascade="all, delete-orphan"
    )