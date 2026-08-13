import click

from werkzeug.security import generate_password_hash

from .extensions import db
from .models import (
    User,
    StudentProfile,
    TeacherProfile,
    Subject,
    TeachingAssignment,
    Enrollment,
)


def register_commands(app):

    @app.cli.command("seed")
    def seed():

        click.echo("Creating seed data...")

        # --------------------------------
        # ADMIN
        # --------------------------------

        admin = User.query.filter_by(
            username="admin"
        ).first()

        if not admin:

            admin = User(
                username="admin",
                email="admin@college.com",
                password_hash=generate_password_hash(
                    "Admin@123"
                ),
                role="admin"
            )

            db.session.add(admin)

        # --------------------------------
        # TEACHER 1
        # --------------------------------

        teacher1 = User.query.filter_by(
            username="teacher1"
        ).first()

        if not teacher1:

            teacher1 = User(
                username="teacher1",
                email="teacher1@college.com",
                password_hash=generate_password_hash(
                    "Teacher@123"
                ),
                role="teacher"
            )

            db.session.add(teacher1)
            db.session.flush()

            db.session.add(
                TeacherProfile(
                    user_id=teacher1.id,
                    employee_id="T001",
                    department="Computer Science"
                )
            )

        # --------------------------------
        # TEACHER 2
        # --------------------------------

        teacher2 = User.query.filter_by(
            username="teacher2"
        ).first()

        if not teacher2:

            teacher2 = User(
                username="teacher2",
                email="teacher2@college.com",
                password_hash=generate_password_hash(
                    "Teacher@123"
                ),
                role="teacher"
            )

            db.session.add(teacher2)
            db.session.flush()

            db.session.add(
                TeacherProfile(
                    user_id=teacher2.id,
                    employee_id="T002",
                    department="Mathematics"
                )
            )

        # --------------------------------
        # STUDENT 1
        # --------------------------------

        student1 = User.query.filter_by(
            username="student1"
        ).first()

        if not student1:

            student1 = User(
                username="student1",
                email="student1@college.com",
                password_hash=generate_password_hash(
                    "Student@123"
                ),
                role="student"
            )

            db.session.add(student1)
            db.session.flush()

            db.session.add(
                StudentProfile(
                    user_id=student1.id,
                    roll_number="ST001",
                    course="BCA",
                    semester=4
                )
            )

        # --------------------------------
        # STUDENT 2
        # --------------------------------

        student2 = User.query.filter_by(
            username="student2"
        ).first()

        if not student2:

            student2 = User(
                username="student2",
                email="student2@college.com",
                password_hash=generate_password_hash(
                    "Student@123"
                ),
                role="student"
            )

            db.session.add(student2)
            db.session.flush()

            db.session.add(
                StudentProfile(
                    user_id=student2.id,
                    roll_number="ST002",
                    course="BCA",
                    semester=4
                )
            )

        db.session.commit()

        # --------------------------------
        # SUBJECTS
        # --------------------------------

        subjects_data = [
            ("PY101", "Python Programming", 4),
            ("DB101", "Database Management", 4),
            ("FL101", "Flask Development", 3),
            ("MA101", "Mathematics", 4),
            ("ST101", "Statistics", 3),
        ]

        subjects = {}

        for code, name, credits in subjects_data:

            subject = Subject.query.filter_by(
                code=code
            ).first()

            if not subject:

                subject = Subject(
                    code=code,
                    name=name,
                    credits=credits
                )

                db.session.add(subject)
                db.session.flush()

            subjects[code] = subject

        # --------------------------------
        # TEACHING ASSIGNMENTS
        # --------------------------------

        assignments = {}

        assignment_data = [
            (
                teacher1.id,
                subjects["PY101"].id,
                "2026-27",
                4,
                "python"
            ),
            (
                teacher1.id,
                subjects["DB101"].id,
                "2026-27",
                4,
                "database"
            ),
            (
                teacher1.id,
                subjects["FL101"].id,
                "2026-27",
                4,
                "flask"
            ),
            (
                teacher2.id,
                subjects["MA101"].id,
                "2026-27",
                4,
                "math"
            ),
            (
                teacher2.id,
                subjects["ST101"].id,
                "2026-27",
                4,
                "statistics"
            ),
        ]

        for teacher_id, subject_id, year, semester, key in assignment_data:

            assignment = TeachingAssignment.query.filter_by(
                teacher_id=teacher_id,
                subject_id=subject_id,
                academic_year=year,
                semester=semester
            ).first()

            if not assignment:

                assignment = TeachingAssignment(
                    teacher_id=teacher_id,
                    subject_id=subject_id,
                    academic_year=year,
                    semester=semester
                )

                db.session.add(assignment)
                db.session.flush()

            assignments[key] = assignment

        # --------------------------------
        # ENROLLMENTS
        # --------------------------------

        enrollment_data = [
            (student1.id, assignments["python"].id),
            (student1.id, assignments["database"].id),
            (student1.id, assignments["math"].id),
            (student1.id, assignments["statistics"].id),

            (student2.id, assignments["python"].id),
            (student2.id, assignments["flask"].id),
            (student2.id, assignments["math"].id),
        ]

        for student_id, assignment_id in enrollment_data:

            existing = Enrollment.query.filter_by(
                student_id=student_id,
                teaching_assignment_id=assignment_id
            ).first()

            if not existing:

                db.session.add(
                    Enrollment(
                        student_id=student_id,
                        teaching_assignment_id=assignment_id,
                        status="active"
                    )
                )

        db.session.commit()

        click.echo("Seed completed successfully.")