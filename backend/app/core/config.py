"""
Application settings loaded from environment variables.
"""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    ENVIRONMENT: str = "development"
    LOG_LEVEL: str = "INFO"
    KMP_DUPLICATE_LIB_OK: str = "TRUE"

    class Config:
        env_file = ".env"


settings = Settings()