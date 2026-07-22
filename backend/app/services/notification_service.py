from sqlalchemy.orm import Session
from app.models.notification import Notification


class NotificationService:
    def create_notification(
        self,
        db: Session,
        user_id: int,
        title: str,
        message: str,
    ) -> Notification:
        notif = Notification(
            user_id=user_id,
            title=title,
            message=message,
            is_read=False,
        )
        db.add(notif)
        db.commit()
        db.refresh(notif)
        return notif

    def get_user_notifications(self, db: Session, user_id: int) -> list:
        return (
            db.query(Notification)
            .filter(Notification.user_id == user_id)
            .order_by(Notification.created_at.desc())
            .all()
        )

    def mark_all_read(self, db: Session, user_id: int) -> int:
        updated = (
            db.query(Notification)
            .filter(Notification.user_id == user_id, Notification.is_read == False)
            .all()
        )
        for n in updated:
            n.is_read = True
        db.commit()
        return len(updated)


notification_service = NotificationService()
