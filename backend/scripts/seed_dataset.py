import csv
import os
import sys

# Add backend root to sys.path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.core.database import SessionLocal, engine, Base
from app.models import user, job, application, notification
from app.models.job import Job
from app.models.user import User

# Build skill abbreviation map

def load_skill_map():
    skills_file = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "dataset", "mappings", "skills.csv")
    mapping = {}
    if os.path.exists(skills_file):
        with open(skills_file, mode="r", encoding="utf-8", errors="ignore") as f:
            reader = csv.DictReader(f)
            for row in reader:
                mapping[row["skill_abr"]] = row["skill_name"]
    return mapping

# Build job_id to list of skills map
def load_job_skills(skill_map):
    job_skills_file = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "dataset", "jobs", "job_skills.csv")
    job_skills = {}
    if os.path.exists(job_skills_file):
        with open(job_skills_file, mode="r", encoding="utf-8", errors="ignore") as f:
            reader = csv.DictReader(f)
            for row in reader:
                jid = row["job_id"]
                s_name = skill_map.get(row["skill_abr"], row["skill_abr"])
                if jid not in job_skills:
                    job_skills[jid] = []
                job_skills[jid].append(s_name)
    return job_skills

def seed_database(limit=100):
    print("Recreating database tables with latest schema...")
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    postings_file = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "dataset", "postings.csv")
    if not os.path.exists(postings_file):
        print(f"Dataset file not found at {postings_file}")
        return

    print("Loading skill mappings...")
    skill_map = load_skill_map()
    job_skills_map = load_job_skills(skill_map)

    print(f"Seeding PostgreSQL database with top {limit} tech/internship postings from dataset...")
    
    count = 0
    with open(postings_file, mode="r", encoding="utf-8", errors="ignore") as f:
        reader = csv.DictReader(f)
        for row in reader:
            title = row.get("title", "").strip()
            company = row.get("company_name", "").strip() or "Tech Company"
            desc = row.get("description", "").strip()
            loc = row.get("location", "").strip() or "Remote"
            
            # Filter for technical roles or internships
            lower_title = title.lower()
            if not any(k in lower_title for k in ["intern", "software", "developer", "engineer", "data", "frontend", "backend", "ai", "ml", "full stack"]):
                continue

            jid = row.get("job_id")
            skills = job_skills_map.get(jid, ["Python", "React", "SQL", "Git"])
            
            # Format salary / stipend
            min_s = row.get("min_salary")
            max_s = row.get("max_salary")
            pay_p = row.get("pay_period", "").lower()
            if max_s and float(max_s) > 0:
                stipend = f"${int(float(min_s)) if min_s else int(float(max_s))} - ${int(float(max_s))} / {pay_p if pay_p else 'yr'}"
            else:
                stipend = "$35 - $55 / hr"

            apply_link = row.get("application_url") or row.get("job_posting_url") or "https://linkedin.com/jobs"

            # Check if job already exists
            existing = db.query(Job).filter(Job.title == title, Job.company == company).first()
            if not existing:
                job_obj = Job(
                    title=title,
                    company=company,
                    description=desc[:2000] if desc else "Tech internship opportunity.",
                    skills=skills[:6],
                    location=loc,
                    stipend=stipend,
                    deadline="2026-08-31",
                    apply_link=apply_link
                )
                db.add(job_obj)
                count += 1
                if count >= limit:
                    break

    db.commit()
    db.close()
    print(f"Successfully seeded {count} job postings into PostgreSQL!")

if __name__ == "__main__":
    seed_database(100)
