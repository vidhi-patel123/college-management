from typing import TYPE_CHECKING

if TYPE_CHECKING:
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

class Subject(db.Model):
    __tablename__ = "subjects"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    code: Mapped[str] = mapped_column(
        String(30),
        unique=True,
        nullable=False
    )

    name: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    credits: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    teaching_assignments: Mapped[
        list["TeachingAssignment"]
    ] = relationship(
        back_populates="subject",
        cascade="all, delete-orphan"
    )