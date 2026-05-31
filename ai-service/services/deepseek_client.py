import httpx
from tenacity import retry, stop_after_attempt, wait_exponential
from config import settings


class DeepSeekClient:
    """DeepSeek API 客户端，封装 LLM 调用逻辑"""

    def __init__(self):
        self.api_key = settings.deepseek_api_key
        self.base_url = settings.deepseek_base_url.rstrip("/")
        self.model = settings.deepseek_model
        self.max_tokens = settings.max_tokens
        self.temperature = settings.temperature

    @retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, min=2, max=10))
    async def chat(self, system_prompt: str, user_message: str, temperature: float | None = None) -> str:
        """发送聊天请求到 DeepSeek API"""
        async with httpx.AsyncClient(timeout=60.0) as client:
            resp = await client.post(
                f"{self.base_url}/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": self.model,
                    "messages": [
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_message},
                    ],
                    "max_tokens": self.max_tokens,
                    "temperature": temperature if temperature is not None else self.temperature,
                },
            )
            resp.raise_for_status()
            data = resp.json()
            return data["choices"][0]["message"]["content"]


deepseek_client = DeepSeekClient()
