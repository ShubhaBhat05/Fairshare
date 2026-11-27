
from uuid import UUID

from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User

from app.schemas.group import (
    GroupCreateRequest,
    GroupCreateResponse,
    GroupResponse,
    GroupDetailsResponse,
    ParticipantCreateRequest,
    ParticipantResponse,
)

from app.services.group_service import (
    create_group,
    get_user_groups,
    get_group_details,
    add_group_participant,
)
from app.services.group_service import (
    create_group,
    get_user_groups,
    get_group_details,
    add_group_participant,
    get_group_participants,
)

router = APIRouter(prefix="/groups", tags=["Groups"])


# POST /groups - Create a group
@router.post(
    "",
    response_model=GroupCreateResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_new_group(
    group_data: GroupCreateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    new_group = create_group(
        db=db,
        group_data=group_data,
        current_user=current_user,
    )

    return {
        "message": "Group created successfully",
        "group": new_group,
    }


# GET /groups - Retrieve user's groups
@router.get(
    "",
    response_model=list[GroupResponse],
)
def get_my_groups(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_user_groups(
        db=db,
        current_user=current_user,
    )


# GET /groups/{group_id} - Retrieve group details
@router.get(
    "/{group_id}",
    response_model=GroupDetailsResponse,
)
def get_group_details_api(
    group_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    group = get_group_details(
        db=db,
        group_id=group_id,
        current_user=current_user,
    )

    if group is None:
        raise HTTPException(
            status_code=404,
            detail="Group not found or you are not a member",
        )

    return {
        **GroupResponse.model_validate(group).model_dump(),
        "participants": group.participants,
    }


# POST /groups/{group_id}/participants - Add participant
@router.post(
    "/{group_id}/participants",
    response_model=ParticipantResponse,
    status_code=status.HTTP_201_CREATED,
)
def add_participant(
    group_id: UUID,
    participant_data: ParticipantCreateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return add_group_participant(
        db=db,
        group_id=group_id,
        participant_data=participant_data,
        current_user=current_user,
    )
# GET /groups/{group_id}/participants
@router.get(
    "/{group_id}/participants",
    response_model=list[ParticipantResponse],
)
def get_group_participants_api(
    group_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_group_participants(
        db=db,
        group_id=group_id,
        current_user=current_user,
    )