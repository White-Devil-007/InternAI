from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.models.job import Job
from app.schemas.job import JobResponse, JobCreate, JobScrapeRequest
from app.services.scraper_service import scraper_service
from app.services.matcher_service import matcher_service

router = APIRouter(prefix="/jobs", tags=["Jobs & Internships"])


@router.get("", response_model=List[JobResponse])
def get_jobs(
    query: Optional[str] = None,
    location: Optional[str] = None,
    db: Session = Depends(get_db),
):
    jobs = db.query(Job).all()

    # Seed with scraped data on first run if empty
    if not jobs:
        scraped = scraper_service.scrape_internships()
        for item in scraped:
            db.add(Job(**item))
        db.commit()
        jobs = db.query(Job).all()

    if query:
        q = query.lower()
        jobs = [
            j for j in jobs
            if q in j.title.lower()
            or q in j.company.lower()
            or q in j.description.lower()
            or any(q in s.lower() for s in (j.skills or []))
        ]
    if location:
        loc = location.lower()
        jobs = [j for j in jobs if loc in (j.location or "").lower()]

    return [JobResponse.model_validate(j) for j in jobs]


@router.get("/{job_id}", response_model=JobResponse)
def get_job_by_id(job_id: int, db: Session = Depends(get_db)):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return JobResponse.model_validate(job)


@router.post("/match/{job_id}")
def match_job(
    job_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    POST /api/jobs/match/{job_id}
    Match user resume skills against job requirements using Gemini AI similarity engine.
    Returns: match_score, matching_skills, missing_skills, recommendations.
    """
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    user_skills = current_user.skills or ["Python", "React", "SQL", "Git"]
    analysis = matcher_service.calculate_match(user_skills, job.description, job.skills or [])
    return analysis


@router.post("/scrape", response_model=List[JobResponse])
def scrape_jobs(req: JobScrapeRequest, db: Session = Depends(get_db)):
    items = scraper_service.scrape_internships(req.query, req.location)
    result = []
    for item in items:
        existing = db.query(Job).filter(
            Job.title == item["title"], Job.company == item["company"]
        ).first()
        if not existing:
            job = Job(**item)
            db.add(job)
            db.commit()
            db.refresh(job)
            result.append(job)
        else:
            result.append(existing)
    return [JobResponse.model_validate(j) for j in result]
