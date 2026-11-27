
from decimal import Decimal, ROUND_DOWN
from uuid import UUID

from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.models.expense import Expense, ExpenseSplit
from app.models.group import GroupParticipant
from app.models.user import User
from app.schemas.expense import ExpenseCreateRequest


def create_expense(
    db: Session,
    group_id: UUID,
    expense_data: ExpenseCreateRequest,
    current_user: User,
) -> Expense:

    current_membership = db.scalar(
        select(GroupParticipant).where(
            GroupParticipant.group_id == group_id,
            GroupParticipant.user_id == current_user.id,
        )
    )

    if current_membership is None:
        raise HTTPException(status_code=403, detail="You are not a member of this group")

    participant_ids = {split.participant_id for split in expense_data.splits}
    participant_ids.add(expense_data.paid_by_participant_id)

    valid_participants = db.scalars(
        select(GroupParticipant).where(
            GroupParticipant.group_id == group_id,
            GroupParticipant.id.in_(participant_ids),
        )
    ).all()

    participant_map = {p.id: p for p in valid_participants}

    if len(participant_map) != len(participant_ids):
        raise HTTPException(status_code=400, detail="One or more participants do not belong to this group")

    if expense_data.split_type == "equal":
        count = len(expense_data.splits)
        base_share = (expense_data.total_amount / count).quantize(
            Decimal("0.01"), rounding=ROUND_DOWN
        )
        remainder = expense_data.total_amount - (base_share * count)

        calculated_splits = []
        for index, split in enumerate(expense_data.splits):
            share = base_share + remainder if index == 0 else base_share
            calculated_splits.append((split.participant_id, share))
    else:
        calculated_splits = [
            (split.participant_id, split.amount_owed)
            for split in expense_data.splits
        ]

    new_expense = Expense(
        group_id=group_id,
        description=expense_data.description.strip(),
        notes=expense_data.notes,
        total_amount=expense_data.total_amount,
        paid_by_participant_id=expense_data.paid_by_participant_id,
        created_by=current_user.id,
    )

    try:
        db.add(new_expense)
        db.flush()

        for participant_id, amount in calculated_splits:
            db.add(
                ExpenseSplit(
                    expense_id=new_expense.id,
                    participant_id=participant_id,
                    amount_owed=amount,
                )
            )

        db.commit()

        return db.scalar(
            select(Expense)
            .options(selectinload(Expense.splits))
            .where(Expense.id == new_expense.id)
        )

    except Exception:
        db.rollback()
        raise


def get_group_expenses(
    db: Session,
    group_id: UUID,
    current_user: User,
) -> list[Expense]:

    membership = db.scalar(
        select(GroupParticipant.id).where(
            GroupParticipant.group_id == group_id,
            GroupParticipant.user_id == current_user.id,
        )
    )

    if membership is None:
        raise HTTPException(status_code=403, detail="You are not a member of this group")

    expenses = db.scalars(
        select(Expense)
        .where(Expense.group_id == group_id)
        .options(selectinload(Expense.splits))
        .order_by(Expense.created_at.desc())
    ).all()

    return list(expenses)


def get_single_expense(
    db: Session,
    group_id: UUID,
    expense_id: UUID,
    current_user: User,
) -> Expense:

    membership = db.scalar(
        select(GroupParticipant.id).where(
            GroupParticipant.group_id == group_id,
            GroupParticipant.user_id == current_user.id,
        )
    )

    if membership is None:
        raise HTTPException(status_code=403, detail="You are not a member of this group")

    expense = db.scalar(
        select(Expense)
        .where(
            Expense.id == expense_id,
            Expense.group_id == group_id,
        )
        .options(selectinload(Expense.splits))
    )

    if expense is None:
        raise HTTPException(status_code=404, detail="Expense not found")

    return expense


def update_expense(
    db: Session,
    group_id: UUID,
    expense_id: UUID,
    expense_data: ExpenseCreateRequest,
    current_user: User,
) -> Expense:

    membership = db.scalar(
        select(GroupParticipant).where(
            GroupParticipant.group_id == group_id,
            GroupParticipant.user_id == current_user.id,
        )
    )

    if membership is None:
        raise HTTPException(status_code=403, detail="You are not a member of this group")

    expense = db.scalar(
        select(Expense)
        .where(
            Expense.id == expense_id,
            Expense.group_id == group_id,
        )
        .options(selectinload(Expense.splits))
    )

    if expense is None:
        raise HTTPException(status_code=404, detail="Expense not found")

    if expense.created_by != current_user.id and membership.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only the expense creator or group admin can update this expense",
        )

    participant_ids = {split.participant_id for split in expense_data.splits}
    participant_ids.add(expense_data.paid_by_participant_id)

    valid_participants = db.scalars(
        select(GroupParticipant).where(
            GroupParticipant.group_id == group_id,
            GroupParticipant.id.in_(participant_ids),
        )
    ).all()

    participant_map = {p.id: p for p in valid_participants}

    if len(participant_map) != len(participant_ids):
        raise HTTPException(
            status_code=400,
            detail="One or more participants do not belong to this group",
        )

    if expense_data.split_type == "equal":
        count = len(expense_data.splits)
        base_share = (expense_data.total_amount / count).quantize(
            Decimal("0.01"), rounding=ROUND_DOWN
        )
        remainder = expense_data.total_amount - (base_share * count)

        calculated_splits = []
        for index, split in enumerate(expense_data.splits):
            share = base_share + remainder if index == 0 else base_share
            calculated_splits.append((split.participant_id, share))
    else:
        calculated_splits = [
            (split.participant_id, split.amount_owed)
            for split in expense_data.splits
        ]

    try:
        expense.description = expense_data.description.strip()
        expense.notes = expense_data.notes
        expense.total_amount = expense_data.total_amount
        expense.paid_by_participant_id = expense_data.paid_by_participant_id

        # Delete old splits first
        expense.splits.clear()
        db.flush()

        # Insert replacement splits
        for participant_id, amount in calculated_splits:
            expense.splits.append(
                ExpenseSplit(
                    participant_id=participant_id,
                    amount_owed=amount,
                )
            )

        db.commit()

        return db.scalar(
            select(Expense)
            .where(Expense.id == expense_id)
            .options(selectinload(Expense.splits))
        )

    except Exception:
        db.rollback()
        raise

def delete_expense(
    db: Session,
    group_id: UUID,
    expense_id: UUID,
    current_user: User,
) -> dict:

    # 1. Verify group membership
    membership = db.scalar(
        select(GroupParticipant).where(
            GroupParticipant.group_id == group_id,
            GroupParticipant.user_id == current_user.id,
        )
    )

    if membership is None:
        raise HTTPException(
            status_code=403,
            detail="You are not a member of this group",
        )

    # 2. Find the expense
    expense = db.scalar(
        select(Expense).where(
            Expense.id == expense_id,
            Expense.group_id == group_id,
        )
    )

    if expense is None:
        raise HTTPException(
            status_code=404,
            detail="Expense not found",
        )

    # 3. Only creator or group admin can delete
    if (
        expense.created_by != current_user.id
        and membership.role != "admin"
    ):
        raise HTTPException(
            status_code=403,
            detail="Only the expense creator or group admin can delete this expense",
        )

    # 4. Delete expense and its associated splits
    try:
        db.delete(expense)
        db.commit()

        return {
            "message": "Expense deleted successfully",
            "expense_id": str(expense_id),
        }

    except Exception:
        db.rollback()
        raise
