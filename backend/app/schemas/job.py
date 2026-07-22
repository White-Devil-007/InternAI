from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime


class JobBase(BaseModel):
    title: str
    company: str
    description: str
    skills: List[str] = []
    location: str
    stipend: Optional[str] = None
    deadline: Optional[str] = None
    apply_link: Optional[str] = None


class JobCreate(JobBase):
    pass


class JobResponse(JobBase):
    id: int
    match_score: Optional[float] = None
    created_at: datetime

    class Config:
        from_attributes = True


class JobScrapeRequest(BaseModel):
    query: str = "Software Engineer Intern"
    location: str = "Remote"
