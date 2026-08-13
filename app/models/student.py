from typing import TYPE_CHECKING

from sqlalchemy import (
    String,
    Integer,
    ForeignKey,
)

from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship,
)

from ..extensions import db


if TYPE_CHECKING:
    from .user import User
    from .enrollment import Enrollment


class StudentProfile(db.Model):
    __tablename__ = "student_profiles"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False
    )

    roll_number: Mapped[str] = mapped_column(
        String(50),
        unique=True,
        nullable=False
    )

    course: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    semester: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    user: Mapped["User"] = relationship(
        "User",
        back_populates="student_profile"
    )

    enrollments: Mapped[list["Enrollment"]] = relationship(
        "Enrollment",
        primaryjoin="StudentProfile.user_id == foreign(Enrollment.student_id)",
        back_populates="student",
        cascade="all, delete-orphan"
    )