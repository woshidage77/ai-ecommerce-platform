from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

    deepseek_api_key: str = "sk-dc299ca4a1dd4ce5bb4c4623ab2d55a6"
    deepseek_base_url: str = "https://api.deepseek.com"
    deepseek_model: str = "deepseek-chat"

    redis_host: str = "localhost"
    redis_port: int = 6379

    max_tokens: int = 2048
    temperature: float = 0.7


settings = Settings()