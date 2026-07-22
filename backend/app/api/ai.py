import os
import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional

from app.core.config import settings
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.models.job import Job
from app.schemas.resume import CoverLetterRequest, CoverLetterResponse
from app.services.matcher_service import matcher_service
from app.services.coverletter_service import coverletter_service
from app.services.gemini_service import gemini_service

router = APIRouter(prefix="/ai", tags=["AI Intelligence"])

COVER_LETTER_DIR = os.path.join(settings.UPLOAD_DIR, "cover_letters")
os.makedirs(COVER_LETTER_DIR, exist_ok=True)


class MatchAnalysisRequest(BaseModel):
    job_id: int


class ChatRequest(BaseModel):
    message: str
    context: Optional[str] = None


@router.post("/match-analysis")
def match_analysis(
    req: MatchAnalysisRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Deep AI analysis of how well the candidate matches a specific job."""
    job = db.query(Job).filter(Job.id == req.job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    user_skills = current_user.skills or []
    analysis = matcher_service.calculate_match(user_skills, job.description, job.skills or [])
    return analysis


@router.post("/coverletter", response_model=CoverLetterResponse)
def generate_cover_letter_ai(
    req: CoverLetterRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    POST /api/ai/coverletter
    Generate personalized cover letter using Gemini AI and save file to storage.
    """
    letter = coverletter_service.generate_cover_letter(
        company_name=req.company_name,
        job_title=req.job_title,
        job_description=req.job_description,
        candidate_name=current_user.name,
        user_notes=req.user_notes or "",
    )

    filename = f"user_{current_user.id}_{req.company_name.replace(' ', '_')}_{uuid.uuid4().hex[:6]}.txt"
    file_path = os.path.join(COVER_LETTER_DIR, filename)
    with open(file_path, "w", encoding="utf-8") as f:
        f.write(letter)

    relative_path = os.path.join("cover_letters", filename)
    return CoverLetterResponse(cover_letter=letter, file_path=relative_path)


@router.post("/chat-assistant")
def chat_assistant(
    req: ChatRequest,
    current_user: User = Depends(get_current_user),
):
    """AI career coach chat, personalised to the candidate's profile."""
    preferred = ", ".join(current_user.preferred_roles or []) or "software engineering"
    skills_str = ", ".join(current_user.skills or []) or "technical skills"

    prompt = f"""
You are InternAI's Career Coach helping '{current_user.name}' 
(college: {current_user.college or 'N/A'}, CGPA: {current_user.cgpa or 'N/A'}).
Their skills: {skills_str}
Their target roles: {preferred}
User message: {req.message}
Context: {req.context or 'General career inquiry'}

Reply in 2-3 short, encouraging, actionable paragraphs.
"""
    fallback = (
        f"Hi {current_user.name}! To land a {preferred} internship, focus on building 2-3 "
        f"portfolio projects using your core skills in {skills_str}. "
        "Quantify your achievements in your resume (e.g., 'reduced load time by 40%') "
        "and personalise each cover letter to the company's specific mission."
    )
    reply = gemini_service.generate_text(prompt, fallback)
    return {"reply": reply}
