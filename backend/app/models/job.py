from sqlalchemy import Column, Integer, String, Text, Date, DateTime, JSON
from datetime import datetime
from app.core.database import Base


class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True, nullable=False)
    company = Column(String, index=True, nullable=False)
    description = Column(Text, nullable=False)
    skills = Column(JSON, default=list)          # ["Python", "React", ...]
    location = Column(String, nullable=False)
    stipend = Column(String, nullable=True)      # e.g. "₹30,000/month" or "$50/hr"
    deadline = Column(String, nullable=True)     # stored as string e.g. "2026-08-31"
    apply_link = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
