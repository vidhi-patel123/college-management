from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from .teacher import TeacherProfile
    from .subject import Subject
    from .enrollment import Enrollment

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


class TeachingAssignment(db.Model):
    __tablename__ = "teaching_assignments"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    teacher_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False
    )

    subject_id: Mapped[int] = mapped_column(
        ForeignKey("subjects.id", ondelete="CASCADE"),
        nullable=False
    )

    academic_year: Mapped[str] = mapped_column(
        String(20),
        nullable=False
    )

    semester: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    
    teacher: Mapped["TeacherProfile"] = relationship(
    "TeacherProfile",
    primaryjoin="foreign(TeachingAssignment.teacher_id) == TeacherProfile.user_id",
    foreign_keys="TeachingAssignment.teacher_id",
    back_populates="teaching_assignments"
)

    subject: Mapped["Subject"] = relationship(
        back_populates="teaching_assignments"
    )

    enrollments: Mapped[
        list["Enrollment"]
    ] = relationship(
        back_populates="teaching_assignment",
        cascade="all, delete-orphan"
    )

    __table_args__ = (
        UniqueConstraint(
            "teacher_id",
            "subject_id",
            "academic_year",
            "semester",
            name="uq_teacher_subject_year_semester"
        ),
    )