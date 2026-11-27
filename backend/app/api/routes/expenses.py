
from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User

from app.schemas.expense import (
    ExpenseCreateRequest,
    ExpenseResponse,
)

from app.services.expense_service import (
    create_expense,
    get_group_expenses,
    get_single_expense,
    update_expense,
    delete_expense,
)


router = APIRouter(prefix="/groups", tags=["Expenses"])


@router.post(
    "/{group_id}/expenses",
    response_model=ExpenseResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_new_expense(
    group_id: UUID,
    expense_data: ExpenseCreateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_expense(
        db=db,
        group_id=group_id,
        expense_data=expense_data,
        current_user=current_user,
    )

@router.get(
    "/{group_id}/expenses",
    response_model=list[ExpenseResponse],
)
def get_expenses_for_group(
    group_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_group_expenses(
        db=db,
        group_id=group_id,
        current_user=current_user,
    )

@router.get(
    "/{group_id}/expenses/{expense_id}",
    response_model=ExpenseResponse,
)
def get_single_expense_for_group(
    group_id: UUID,
    expense_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_single_expense(
        db=db,
        group_id=group_id,
        expense_id=expense_id,
        current_user=current_user,
    )

@router.put(
    "/{group_id}/expenses/{expense_id}",
    response_model=ExpenseResponse,
)
def update_existing_expense(
    group_id: UUID,
    expense_id: UUID,
    expense_data: ExpenseCreateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return update_expense(
        db=db,
        group_id=group_id,
        expense_id=expense_id,
        expense_data=expense_data,
        current_user=current_user,
    )

@router.delete(
    "/{group_id}/expenses/{expense_id}",
)
def delete_existing_expense(
    group_id: UUID,
    expense_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return delete_expense(
        db=db,
        group_id=group_id,
        expense_id=expense_id,
        current_user=current_user,
    )
