from sqlalchemy import Column, Integer, String, Float, DateTime, JSON
from datetime import datetime
from app.core.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    college = Column(String, nullable=True)
    cgpa = Column(Float, nullable=True)
    skills = Column(JSON, default=list)           # ["React", "Python", ...]
    preferred_roles = Column(JSON, default=list)  # ["SWE Intern", "ML Intern"]
    location = Column(String, nullable=True)
    resume_path = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
