from app.services.gemini_service import gemini_service


class CoverLetterService:
    def generate_cover_letter(
        self,
        company_name: str,
        job_title: str,
        job_description: str,
        candidate_name: str,
        user_notes: str = "",
    ) -> str:
        prompt = f"""
Write a professional, compelling cover letter for candidate '{candidate_name}' 
applying to '{company_name}' for the '{job_title}' position.

Job Description: {job_description[:1500]}
Candidate Notes: {user_notes}

Keep it to 3 impactful paragraphs. Use strong action language, reference the 
company's mission, and highlight technical enthusiasm.
"""
        fallback = f"""Dear Hiring Team at {company_name},

I am writing with great enthusiasm to apply for the {job_title} position at {company_name}. \
As a driven software engineering student with hands-on experience in full-stack development, \
REST API design, and AI integration, I am excited by the opportunity to contribute to your team's \
innovative engineering efforts.

Through academic projects and open-source contributions, I have developed a strong command of \
modern software development practices — building scalable applications, optimising database queries, \
and delivering clean, maintainable code. I thrive in environments that challenge me to learn rapidly \
and collaborate closely with cross-functional teams.

{company_name}'s commitment to technical excellence and impactful products strongly resonates with \
my own values. I would be thrilled to bring my skills, energy, and dedication to your internship \
programme and grow alongside your engineering team.

Sincerely,
{candidate_name}
"""
        return gemini_service.generate_text(prompt, fallback)


coverletter_service = CoverLetterService()
