from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.user import UserResponse, UserUpdate

router = APIRouter(prefix="/profile", tags=["User Profile"])


@router.get("", response_model=UserResponse)
def get_profile(current_user: User = Depends(get_current_user)):
    return UserResponse.model_validate(current_user)


@router.put("", response_model=UserResponse)
def update_profile(
    profile_in: UserUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if profile_in.name is not None:
        current_user.name = profile_in.name
    if profile_in.college is not None:
        current_user.college = profile_in.college
    if profile_in.cgpa is not None:
        current_user.cgpa = profile_in.cgpa
    if profile_in.skills is not None:
        current_user.skills = profile_in.skills
    if profile_in.preferred_roles is not None:
        current_user.preferred_roles = profile_in.preferred_roles
    if profile_in.location is not None:
        current_user.location = profile_in.location

    db.commit()
    db.refresh(current_user)
    return UserResponse.model_validate(current_user)
