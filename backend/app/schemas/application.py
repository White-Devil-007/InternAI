from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ApplicationCreate(BaseModel):
    job_id: Optional[int] = None
    company: Optional[str] = None
    role_title: Optional[str] = None
    status: str = "Applied"
    match_score: Optional[float] = None


class ApplicationUpdate(BaseModel):
    status: Optional[str] = None
    match_score: Optional[float] = None
    company: Optional[str] = None
    role_title: Optional[str] = None
    cover_letter_path: Optional[str] = None
    resume_path: Optional[str] = None


class ApplicationResponse(BaseModel):
    id: int
    user_id: int
    job_id: Optional[int] = None
    company: Optional[str] = None
    role_title: Optional[str] = None
    status: str
    match_score: Optional[float] = None
    cover_letter_path: Optional[str] = None
    resume_path: Optional[str] = None
    applied_at: datetime

    class Config:
        from_attributes = True
