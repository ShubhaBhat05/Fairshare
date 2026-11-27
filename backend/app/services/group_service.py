
import uuid

from sqlalchemy.orm import Session
from sqlalchemy import select

from app.models.group import Group, GroupParticipant
from app.models.user import User
from app.schemas.group import GroupCreateRequest
from fastapi import HTTPException, status
from sqlalchemy import func
from app.schemas.group import ParticipantCreateRequest

def create_group(
    db: Session,
    group_data: GroupCreateRequest,
    current_user: User,
) -> Group:

    new_group = Group(
        name=group_data.name.strip(),
        description=group_data.description,
        category=group_data.category,
        cover_image_url=group_data.cover_image_url,
        created_by=current_user.id,
    )

    db.add(new_group)
    db.flush()

    creator = GroupParticipant(
        group_id=new_group.id,
        user_id=current_user.id,
        guest_name=None,
        member_type="registered",
        role="admin",
    )

    db.add(creator)
    db.commit()
    db.refresh(new_group)

    return new_group


def get_user_groups(
    db: Session,
    current_user: User,
) -> list[Group]:

    statement = (
        select(Group)
        .join(
            GroupParticipant,
            Group.id == GroupParticipant.group_id
        )
        .where(
            GroupParticipant.user_id == current_user.id
        )
        .order_by(Group.created_at.desc())
    )

    return list(db.scalars(statement).all())


def get_group_details(
    db: Session,
    group_id: uuid.UUID,
    current_user: User,
) -> Group | None:

    statement = (
        select(Group)
        .join(
            GroupParticipant,
            Group.id == GroupParticipant.group_id
        )
        .where(
            Group.id == group_id,
            GroupParticipant.user_id == current_user.id
        )
    )
    

    return db.scalar(statement)

def add_group_participant(
    db: Session,
    group_id: uuid.UUID,
    participant_data: ParticipantCreateRequest,
    current_user: User,
) -> GroupParticipant:

    # 1. Check whether the group exists
    group = db.get(Group, group_id)

    if group is None:
        raise HTTPException(
            status_code=404,
            detail="Group not found",
        )

    # 2. Check whether the current user is an admin
    admin_check = db.scalar(
        select(GroupParticipant).where(
            GroupParticipant.group_id == group_id,
            GroupParticipant.user_id == current_user.id,
            GroupParticipant.role == "admin",
        )
    )

    if admin_check is None:
        raise HTTPException(
            status_code=403,
            detail="Only group admins can add participants",
        )

    # 3. Handle registered members
    if participant_data.member_type == "registered":

        email = participant_data.email.strip().lower()

        new_user = db.scalar(
            select(User).where(func.lower(User.email) == email)
        )

        if new_user is None:
            raise HTTPException(
                status_code=404,
                detail="No registered user found with this email",
            )

        existing_member = db.scalar(
            select(GroupParticipant).where(
                GroupParticipant.group_id == group_id,
                GroupParticipant.user_id == new_user.id,
            )
        )

        if existing_member:
            raise HTTPException(
                status_code=409,
                detail="User is already a participant in this group",
            )

        new_participant = GroupParticipant(
            group_id=group_id,
            user_id=new_user.id,
            guest_name=None,
            member_type="registered",
            role="member",
        )

    # 4. Handle guest members
    else:
        guest_name = participant_data.guest_name.strip()

        new_participant = GroupParticipant(
            group_id=group_id,
            user_id=None,
            guest_name=guest_name,
            member_type="guest",
            role="member",
        )

    # 5. Save participant
    db.add(new_participant)
    db.commit()
    db.refresh(new_participant)

    return new_participant
def get_group_participants(
    db: Session,
    group_id: uuid.UUID,
    current_user: User,
) -> list[GroupParticipant]:

    # Check whether the user belongs to this group
    membership = db.scalar(
        select(GroupParticipant).where(
            GroupParticipant.group_id == group_id,
            GroupParticipant.user_id == current_user.id,
        )
    )

    if membership is None:
        raise HTTPException(
            status_code=404,
            detail="Group not found or you are not a member",
        )

    # Retrieve all participants
    statement = (
        select(GroupParticipant)
        .where(GroupParticipant.group_id == group_id)
        .order_by(GroupParticipant.joined_at.asc())
    )

    return list(db.scalars(statement).all())