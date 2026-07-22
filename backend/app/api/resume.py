import os
import shutil
import uuid
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.resume import (
    ResumeParseResponse,
    ResumeOptimizeRequest,
    ResumeOptimizeResponse,
    CoverLetterRequest,
    CoverLetterResponse,
)
from app.services.parser_service import parser_service
from app.services.resume_optimizer import resume_optimizer
from app.services.coverletter_service import coverletter_service

router = APIRouter(prefix="/resume", tags=["Resume & AI Tools"])

ALLOWED_EXTENSIONS = {".pdf", ".docx", ".txt"}
RESUME_DIR = os.path.join(settings.UPLOAD_DIR, "resumes")
COVER_LETTER_DIR = os.path.join(settings.UPLOAD_DIR, "cover_letters")


def _validate_file(file: UploadFile) -> str:
    ext = os.path.splitext(file.filename or "")[-1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type '{ext}'. Allowed: {ALLOWED_EXTENSIONS}",
        )
    return ext


def extract_text_from_file(file_path: str, ext: str) -> str:
    """Extracts raw text content from uploaded PDF, DOCX, or TXT resume files."""
    text = ""
    try:
        if ext == ".pdf":
            from pypdf import PdfReader
            reader = PdfReader(file_path)
            extracted = [page.extract_text() or "" for page in reader.pages]
            text = "\n".join(extracted)
        elif ext == ".docx":
            import docx
            doc = docx.Document(file_path)
            extracted = [p.text for p in doc.paragraphs if p.text]
            text = "\n".join(extracted)
        elif ext == ".txt":
            with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                text = f.read()
    except Exception as e:
        print(f"Error extracting text from resume file {file_path}: {e}")
    return text.strip()


@router.post("/upload", response_model=ResumeParseResponse)
def upload_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Upload a resume file (PDF, DOCX, TXT), save to File Storage, 
    extract actual text content, and parse candidate skills via Gemini AI.
    """
    ext = _validate_file(file)

    filename = f"user_{current_user.id}_{uuid.uuid4().hex}{ext}"
    file_path = os.path.join(RESUME_DIR, filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Store relative path so it's portable across deployments
    current_user.resume_path = os.path.join("resumes", filename)

    # Extract actual text content from uploaded file
    extracted_text = extract_text_from_file(file_path, ext)
    if len(extracted_text) > 30:
        resume_context = extracted_text
    else:
        resume_context = (
            f"Candidate Name: {current_user.name}. "
            f"College: {current_user.college or 'N/A'}. "
            f"Skills: {', '.join(current_user.skills or [])}."
        )

    parsed = parser_service.parse_resume_text(resume_context)

    # Sync parsed data back to user profile
    if parsed.get("skills"):
        current_user.skills = list(set((current_user.skills or []) + parsed["skills"]))
    if parsed.get("preferred_roles"):
        current_user.preferred_roles = list(
            set((current_user.preferred_roles or []) + parsed["preferred_roles"])
        )
    if parsed.get("college") and not current_user.college:
        current_user.college = parsed["college"]
    if parsed.get("cgpa") and not current_user.cgpa:
        current_user.cgpa = parsed["cgpa"]

    db.commit()
    return ResumeParseResponse(**parsed)


@router.get("/download")
def download_resume(current_user: User = Depends(get_current_user)):
    """Download the user's stored resume file."""
    if not current_user.resume_path:
        raise HTTPException(status_code=404, detail="No resume uploaded yet.")
    full_path = os.path.join(settings.UPLOAD_DIR, current_user.resume_path)
    if not os.path.exists(full_path):
        raise HTTPException(status_code=404, detail="Resume file not found in storage.")
    return FileResponse(full_path, filename=os.path.basename(full_path))


@router.post("/optimize", response_model=ResumeOptimizeResponse)
def optimize_resume(
    req: ResumeOptimizeRequest,
    current_user: User = Depends(get_current_user),
):
    """AI-optimise resume bullet points for ATS & impact."""
    result = resume_optimizer.optimize_bullets(req.bullet_points, req.target_role)
    return ResumeOptimizeResponse(**result)


@router.post("/cover-letter", response_model=CoverLetterResponse)
def generate_cover_letter(
    req: CoverLetterRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Generate a personalised AI cover letter and save it to File Storage."""
    letter = coverletter_service.generate_cover_letter(
        company_name=req.company_name,
        job_title=req.job_title,
        job_description=req.job_description,
        candidate_name=current_user.name,
        user_notes=req.user_notes or "",
    )

    # Persist to File Storage
    filename = (
        f"user_{current_user.id}_"
        f"{req.company_name.replace(' ', '_')}_{uuid.uuid4().hex[:6]}.txt"
    )
    file_path = os.path.join(COVER_LETTER_DIR, filename)
    with open(file_path, "w", encoding="utf-8") as f:
        f.write(letter)

    relative_path = os.path.join("cover_letters", filename)
    return CoverLetterResponse(cover_letter=letter, file_path=relative_path)
