from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.models.job import Job
from app.models.application import Application
from app.schemas.application import ApplicationCreate, ApplicationUpdate, ApplicationResponse

router = APIRouter(prefix="/tracker", tags=["Application Tracker"])

VALID_STATUSES = {"Saved", "Applied", "Interviewing", "Offered", "Rejected"}


@router.get("/applications", response_model=List[ApplicationResponse])
def get_applications(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    apps = db.query(Application).filter(Application.user_id == current_user.id).all()
    return [ApplicationResponse.model_validate(a) for a in apps]


@router.post("/applications", response_model=ApplicationResponse)
@router.post("/apply", response_model=ApplicationResponse)
def create_application(
    app_in: ApplicationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    POST /api/tracker/apply OR POST /api/tracker/applications
    Creates a new application tracking entry in PostgreSQL.
    """
    if app_in.status not in VALID_STATUSES:
        raise HTTPException(status_code=400, detail=f"Invalid status. Must be one of: {VALID_STATUSES}")

    company = app_in.company
    role_title = app_in.role_title

    if app_in.job_id:
        job = db.query(Job).filter(Job.id == app_in.job_id).first()
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        if not company:
            company = job.company
        if not role_title:
            role_title = job.title

    app_obj = Application(
        user_id=current_user.id,
        job_id=app_in.job_id,
        company=company or "Company",
        role_title=role_title or "Internship Position",
        status=app_in.status,
        match_score=app_in.match_score or 85.0,
    )
    db.add(app_obj)
    db.commit()
    db.refresh(app_obj)
    return ApplicationResponse.model_validate(app_obj)


@router.put("/applications/{app_id}", response_model=ApplicationResponse)
def update_application(
    app_id: int,
    app_in: ApplicationUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    app_obj = db.query(Application).filter(
        Application.id == app_id,
        Application.user_id == current_user.id,
    ).first()
    if not app_obj:
        raise HTTPException(status_code=404, detail="Application not found")

    if app_in.status is not None:
        if app_in.status not in VALID_STATUSES:
            raise HTTPException(status_code=400, detail=f"Invalid status. Must be one of: {VALID_STATUSES}")
        app_obj.status = app_in.status
    if app_in.match_score is not None:
        app_obj.match_score = app_in.match_score
    if app_in.company is not None:
        app_obj.company = app_in.company
    if app_in.role_title is not None:
        app_obj.role_title = app_in.role_title
    if app_in.cover_letter_path is not None:
        app_obj.cover_letter_path = app_in.cover_letter_path
    if app_in.resume_path is not None:
        app_obj.resume_path = app_in.resume_path

    db.commit()
    db.refresh(app_obj)
    return ApplicationResponse.model_validate(app_obj)


@router.delete("/applications/{app_id}")
def delete_application(
    app_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    app_obj = db.query(Application).filter(
        Application.id == app_id,
        Application.user_id == current_user.id,
    ).first()
    if not app_obj:
        raise HTTPException(status_code=404, detail="Application not found")
    db.delete(app_obj)
    db.commit()
    return {"message": "Application deleted successfully"}
