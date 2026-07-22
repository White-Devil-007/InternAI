from pydantic import BaseModel
from typing import List, Optional


class ResumeParseResponse(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    college: Optional[str] = None
    cgpa: Optional[float] = None
    skills: List[str] = []
    experience: List[dict] = []
    education: List[dict] = []
    preferred_roles: List[str] = []
    summary: str = ""


class ResumeOptimizeRequest(BaseModel):
    bullet_points: List[str]
    target_role: str = "Software Engineer Intern"


class ResumeOptimizeResponse(BaseModel):
    original_bullets: List[str]
    optimized_bullets: List[str]
    keywords_added: List[str]
    feedback: str


class CoverLetterRequest(BaseModel):
    company_name: str
    job_title: str
    job_description: str
    user_notes: Optional[str] = ""


class CoverLetterResponse(BaseModel):
    cover_letter: str
    file_path: Optional[str] = None   # path in storage/cover_letters/ for download
    tone: str = "Professional & Enthusiastic"
