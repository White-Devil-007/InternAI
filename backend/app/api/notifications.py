from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.models.notification import Notification
from app.services.notification_service import notification_service

router = APIRouter(prefix="/notifications", tags=["Notifications"])


class NotificationResponse(BaseModel):
    id: int
    user_id: int
    title: str
    message: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True


@router.get("", response_model=List[NotificationResponse])
def get_notifications(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    GET /api/notifications
    Fetch user notifications from PostgreSQL database.
    """
    notifs = notification_service.get_user_notifications(db, current_user.id)

    # Seed demo notifications on first run if user has none
    if not notifs:
        n1 = notification_service.create_notification(
            db,
            current_user.id,
            title="Interview Scheduled!",
            message="Vercel Frontend Developer Intern interview next Tuesday at 2:00 PM EST.",
        )
        n2 = notification_service.create_notification(
            db,
            current_user.id,
            title="AI Resume Insight",
            message="Adding 'Docker' & 'Kubernetes' to your skills will increase your match score by +12%.",
        )
        n3 = notification_service.create_notification(
            db,
            current_user.id,
            title="New Internship Postings",
            message="5 new Software Engineering Internships added matching your profile.",
        )
        notifs = [n1, n2, n3]

    return [NotificationResponse.model_validate(n) for n in notifs]


@router.put("/read-all")
def mark_notifications_read(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    PUT /api/notifications/read-all
    Mark all user notifications as read.
    """
    count = notification_service.mark_all_read(db, current_user.id)
    return {"message": f"Marked {count} notifications as read", "updated_count": count}
