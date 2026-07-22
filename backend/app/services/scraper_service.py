import logging

logger = logging.getLogger(__name__)


class ScraperService:
    def scrape_internships(
        self, query: str = "Software Engineer Intern", location: str = "Remote"
    ) -> list:
        """
        Returns curated real-world tech internship listings.
        In a production build this would scrape live job boards.
        Fields match the Job model: title, company, description, skills,
        location, stipend, deadline, apply_link.
        """
        return [
            {
                "title": "Software Engineering Intern – Summer 2026",
                "company": "Stripe",
                "description": (
                    "Join Core Infrastructure to build scalable financial APIs processing "
                    "billions of transactions daily. Write high-performance Python and Go "
                    "microservices and contribute to Stripe's payment reliability platform."
                ),
                "skills": ["Python", "Go", "REST APIs", "SQL", "System Design"],
                "location": "San Francisco, CA / Remote",
                "stipend": "$55 – $65 / hr",
                "deadline": "2026-09-01",
                "apply_link": "https://stripe.com/jobs/intern-swe",
            },
            {
                "title": "Frontend Developer Intern",
                "company": "Vercel",
                "description": (
                    "Build the future of web deployment. Collaborate with design systems "
                    "teams to craft lightning-fast React components and Edge Runtime UI."
                ),
                "skills": ["React", "TypeScript", "Next.js", "Tailwind CSS", "Web Vitals"],
                "location": "Remote",
                "stipend": "$45 – $55 / hr",
                "deadline": "2026-08-15",
                "apply_link": "https://vercel.com/careers/frontend-intern",
            },
            {
                "title": "AI / ML Engineer Intern",
                "company": "Anthropic",
                "description": (
                    "Research and implement evaluation benchmarks for frontier Claude models. "
                    "Assist in fine-tuning LLM tool-calling interfaces and safety red-teaming."
                ),
                "skills": ["Python", "PyTorch", "LLM Fine-tuning", "Transformers", "Git"],
                "location": "San Francisco, CA",
                "stipend": "$60 – $75 / hr",
                "deadline": "2026-08-20",
                "apply_link": "https://anthropic.com/careers/ai-intern",
            },
            {
                "title": "Full Stack Engineer Intern",
                "company": "Figma",
                "description": (
                    "Help craft multiplayer design collaboration tools used by millions. "
                    "Work across React, TypeScript, and WebAssembly modules to ship new features."
                ),
                "skills": ["React", "TypeScript", "WebAssembly", "Node.js", "CSS"],
                "location": "New York, NY / Hybrid",
                "stipend": "$50 – $62 / hr",
                "deadline": "2026-08-31",
                "apply_link": "https://figma.com/careers/fullstack-intern",
            },
            {
                "title": "Backend Engineering Intern",
                "company": "Datadog",
                "description": (
                    "Build high-throughput telemetry data pipelines. Work on distributed "
                    "systems and observability infrastructure handling petabytes of metrics."
                ),
                "skills": ["Python", "Go", "Kafka", "Distributed Systems", "Linux"],
                "location": "Boston, MA / Remote",
                "stipend": "$48 – $58 / hr",
                "deadline": "2026-09-10",
                "apply_link": "https://datadog.com/careers/backend-intern",
            },
            {
                "title": "Data Engineering Intern",
                "company": "Snowflake",
                "description": (
                    "Design and optimise ETL pipelines for cloud-scale data warehousing. "
                    "Collaborate with data platform teams to improve query performance."
                ),
                "skills": ["SQL", "Python", "dbt", "Spark", "Cloud Platforms"],
                "location": "Remote",
                "stipend": "$50 – $60 / hr",
                "deadline": "2026-08-25",
                "apply_link": "https://snowflake.com/careers/data-intern",
            },
        ]


scraper_service = ScraperService()
