from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from datetime import datetime
from app.core.database import Base


class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    job_id = Column(Integer, ForeignKey("jobs.id"), nullable=True)
    company = Column(String, nullable=True)
    role_title = Column(String, nullable=True)
    status = Column(String, default="Applied")   # Saved | Applied | Interviewing | Offered | Rejected
    match_score = Column(Float, nullable=True)   # 0-100
    cover_letter_path = Column(String, nullable=True)  # relative path in storage/cover_letters/
    resume_path = Column(String, nullable=True)        # relative path in storage/resumes/
    applied_at = Column(DateTime, default=datetime.utcnow)
