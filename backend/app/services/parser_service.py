from app.services.gemini_service import gemini_service


class ResumeParserService:
    def parse_resume_text(self, text_content: str) -> dict:
        prompt = f"""
Analyze the following resume text and extract candidate information:
---
{text_content[:4000]}
---
Extract and return a JSON object with these exact keys:
- name (string)
- email (string)
- phone (string)
- college (string - university/college name)
- cgpa (float or null - GPA/CGPA score)
- skills (array of strings - technical skills)
- preferred_roles (array of strings - inferred target job roles)
- experience (array of objects with: title, company, highlights)
- education (array of objects with: degree, school, year)
- summary (string - 1-2 sentence professional summary)

Return ONLY valid JSON.
"""
        fallback = {
            "name": "Alex Rivera",
            "email": "alex.rivera@university.edu",
            "phone": "+1 (555) 019-2834",
            "college": "State University of Technology",
            "cgpa": 3.7,
            "skills": [
                "React", "JavaScript", "Python", "FastAPI",
                "REST APIs", "Git", "SQL", "Tailwind CSS", "Docker"
            ],
            "preferred_roles": [
                "Software Engineering Intern",
                "Full Stack Developer Intern",
                "Backend Engineer Intern"
            ],
            "experience": [
                {
                    "title": "Software Engineering Fellow",
                    "company": "Open Source Project",
                    "highlights": [
                        "Built full-stack applications using React and FastAPI.",
                        "Optimised SQL queries, reducing load time by 35%."
                    ]
                }
            ],
            "education": [
                {
                    "degree": "B.S. in Computer Science",
                    "school": "State University of Technology",
                    "year": "2023 – 2026 (Expected)"
                }
            ],
            "summary": (
                "Motivated CS undergraduate with full-stack development experience, "
                "passionate about building scalable web applications and AI integrations."
            )
        }
        return gemini_service.generate_json(prompt, fallback)


parser_service = ResumeParserService()
