"""Add user active status

Revision ID: ec604a621498
Revises: 94d87f9b6670
Create Date: 2026-08-14 11:38:12.204531

"""

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = "ec604a621498"
down_revision = "94d87f9b6670"
branch_labels = None
depends_on = None


def upgrade():

    # Step 1:
    # Add the column temporarily as nullable.
    with op.batch_alter_table("users", schema=None) as batch_op:
        batch_op.add_column(
            sa.Column(
                "is_active",
                sa.Boolean(),
                nullable=True
            )
        )

    # Step 2:
    # Existing users should be active.
    op.execute(
        "UPDATE users SET is_active = TRUE WHERE is_active IS NULL"
    )

    # Step 3:
    # Now that every existing user has a value,
    # make the column NOT NULL.
    with op.batch_alter_table("users", schema=None) as batch_op:
        batch_op.alter_column(
            "is_active",
            existing_type=sa.Boolean(),
            nullable=False
        )


def downgrade():

    with op.batch_alter_table("users", schema=None) as batch_op:
        batch_op.drop_column("is_active")