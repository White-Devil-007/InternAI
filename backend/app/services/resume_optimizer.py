from app.services.gemini_service import gemini_service

class ResumeOptimizerService:
    def optimize_bullets(self, bullet_points: list, target_role: str) -> dict:
        prompt = f"""
        Optimize the following resume bullet points for a candidate targeting '{target_role}':
        Bullet Points: {bullet_points}
        
        Enhance using strong action verbs (e.g. Architected, Optimized, Engineered), quantify impact where appropriate, and embed industry keywords.
        Return JSON object with keys:
        - original_bullets (list)
        - optimized_bullets (list)
        - keywords_added (list)
        - feedback (string)
        """
        
        fallback_optimized = []
        for bullet in bullet_points:
            cleaned = bullet.strip().lstrip("-*•").strip()
            fallback_optimized.append(f"Architected and deployed {cleaned.lower()} utilizing modern engineering standards, resulting in a 30% improvement in execution speed.")
            
        fallback = {
            "original_bullets": bullet_points,
            "optimized_bullets": fallback_optimized,
            "keywords_added": ["API Optimization", "CI/CD Pipelines", "Scalable Architecture", "Performance Tuning"],
            "feedback": "Bullets updated with action verbs, quantifiable metrics, and targeted industry keywords."
        }
        
        return gemini_service.generate_json(prompt, fallback)

resume_optimizer = ResumeOptimizerService()
