from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    gemini_api_key: str | None = None
    # Many Gemini models are versioned/aliased and may move over time.
    # `gemini-flash-latest` is the recommended alias to avoid 404 "model not found".
    gemini_model: str = "gemini-flash-latest"
    # Max characters of extracted resume text to send to the model.
    # This keeps requests responsive and avoids token blow-ups.
    resume_text_char_limit: int = 30000


settings = Settings()

