import json
import logging
from app.core.config import settings

logger = logging.getLogger(__name__)


class GeminiService:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.model = None
        if self.api_key:
            try:
                import google.generativeai as genai
                genai.configure(api_key=self.api_key)
                
                model_name = getattr(settings, "GEMINI_MODEL", "gemini-3.6-flash")
                self.model = genai.GenerativeModel(model_name)
                logger.info(f"Initialized Gemini model: {model_name}")
            except Exception as e:
                logger.warning(f"Failed to initialize Gemini API client: {e}")

    def generate_text(self, prompt: str, fallback_response: str = "") -> str:
        if self.model:
            try:
                response = self.model.generate_content(prompt)
                if response and hasattr(response, "text") and response.text:
                    return response.text
            except Exception as e:
                logger.error(f"Gemini API execution error: {e}")
        return fallback_response

    def generate_json(self, prompt: str, fallback_dict: dict) -> dict:
        if self.model:
            try:
                response = self.model.generate_content(prompt + "\nReturn ONLY valid JSON.")
                if response and hasattr(response, "text") and response.text:
                    cleaned_text = response.text.strip().lstrip("```json").rstrip("```").strip()
                    return json.loads(cleaned_text)
            except Exception as e:
                logger.error(f"Gemini API JSON parsing error: {e}")
        return fallback_dict


gemini_service = GeminiService()
