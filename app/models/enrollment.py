from datetime import datetime, timezone
from typing import TYPE_CHECKING

from sqlalchemy import (
    Integer,
    ForeignKey,
    DateTime,
    String,
    UniqueConstraint,
)

from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship,
)

from ..extensions import db


if TYPE_CHECKING:
    from .student import StudentProfile
    from .teaching_assignment import TeachingAssignment


class Enrollment(db.Model):
    __tablename__ = "enrollments"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    student_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False
    )

    teaching_assignment_id: Mapped[int] = mapped_column(
        ForeignKey(
            "teaching_assignments.id",
            ondelete="CASCADE"
        ),
        nullable=False
    )

    enrolled_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False
    )

    status: Mapped[str] = mapped_column(
        String(20),
        default="active",
        nullable=False
    )

    student: Mapped["StudentProfile"] = relationship(
        "StudentProfile",
        primaryjoin="foreign(Enrollment.student_id) == StudentProfile.user_id",
        back_populates="enrollments"
    )

    teaching_assignment: Mapped["TeachingAssignment"] = relationship(
        "TeachingAssignment",
        back_populates="enrollments"
    )

    __table_args__ = (
        UniqueConstraint(
            "student_id",
            "teaching_assignment_id",
            name="uq_student_teaching_assignment"
        ),
    )