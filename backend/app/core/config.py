import os
from typing import Optional
from pydantic_settings import BaseSettings


BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))


class Settings(BaseSettings):
    PROJECT_NAME: str = "InternAI Platform"
    API_V1_STR: str = "/api"

    # ── Security ────────────────────────────────────────────────────────────
    SECRET_KEY: str = "internai_super_secret_jwt_key_2026"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days

    # ── Database ────────────────────────────────────────────────────────────
    # Allow overriding full DATABASE_URL directly in .env (SQLite or PostgreSQL)
    DATABASE_URL: Optional[str] = None

    POSTGRES_HOST: str = "localhost"
    POSTGRES_PORT: int = 5432
    POSTGRES_USER: str = "postgres"
    POSTGRES_PASSWORD: str = "postgres"
    POSTGRES_DB: str = "internai"

    def get_database_url(self) -> str:
        """Returns DATABASE_URL if set in .env, else builds PostgreSQL connection string."""
        if self.DATABASE_URL:
            return self.DATABASE_URL
        return (
            f"postgresql://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}"
            f"@{self.POSTGRES_HOST}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"
        )

    # ── File Storage ─────────────────────────────────────────────────────────
    UPLOAD_DIR: str = os.path.join(BASE_DIR, "storage")
    MAX_UPLOAD_SIZE_MB: int = 10

    # ── Gemini AI (Model: gemini-3.6-flash) ────────────────────────
    GEMINI_API_KEY: str = ""
    GEMINI_MODEL: str = "gemini-3.6-flash"

    class Config:
        env_file = os.path.join(BASE_DIR, ".env")
        env_file_encoding = "utf-8"
        case_sensitive = True
        extra = "ignore"  # Allow extra env vars without crashing


settings = Settings()

# Ensure storage directories exist at startup
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
os.makedirs(os.path.join(settings.UPLOAD_DIR, "resumes"), exist_ok=True)
os.makedirs(os.path.join(settings.UPLOAD_DIR, "cover_letters"), exist_ok=True)
os.makedirs(os.path.join(settings.UPLOAD_DIR, "generated_cvs"), exist_ok=True)
