"""AI 电商服务 - FastAPI 主入口"""
import logging
from contextlib import asynccontextmanager

import redis.asyncio as aioredis
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from config import settings
from models import (
    ProductCopyRequest, ProductCopyResponse,
    CustomerServiceRequest, CustomerServiceResponse,
    AISearchRequest, AISearchResponse, AISearchResult,
    HealthResponse,
)
from services.product_copy import generate_product_copy
from services.customer_service import answer_customer_question
from services.ai_search import semantic_search

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

redis_client: aioredis.Redis | None = None


async def get_redis() -> aioredis.Redis:
    global redis_client
    if redis_client is None:
        redis_client = aioredis.from_url(
            f"redis://{settings.redis_host}:{settings.redis_port}",
            decode_responses=True,
        )
    return redis_client


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("AI Service starting up...")
    yield
    if redis_client:
        await redis_client.close()
    logger.info("AI Service shut down.")


app = FastAPI(
    title="AI 电商智能服务",
    description="基于 DeepSeek API 的电商 AI 辅助服务：商品文案生成、AI客服、智能搜索",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", response_model=HealthResponse)
async def health_check():
    return HealthResponse(status="ok", version="1.0.0")


@app.post("/api/ai/product-copy", response_model=ProductCopyResponse)
async def product_copy(req: ProductCopyRequest):
    """AI 商品文案生成：根据商品名称和参数生成标题、卖点、描述"""
    try:
        result = await generate_product_copy(req.product_name, req.parameters or "")
        return ProductCopyResponse(**result)
    except Exception as e:
        logger.error(f"Product copy generation failed: {e}")
        raise HTTPException(status_code=500, detail=f"文案生成失败: {str(e)}")


@app.post("/api/ai/customer-service", response_model=CustomerServiceResponse)
async def customer_service(req: CustomerServiceRequest):
    """AI 客服：根据商品信息回答用户咨询"""
    try:
        answer = await answer_customer_question(req.product_info, req.question)
        return CustomerServiceResponse(answer=answer)
    except Exception as e:
        logger.error(f"Customer service failed: {e}")
        raise HTTPException(status_code=500, detail=f"客服回复失败: {str(e)}")


@app.post("/api/ai/search", response_model=AISearchResponse)
async def ai_search(req: AISearchRequest):
    """AI 语义搜索：用自然语言搜索商品"""
    try:
        result = await semantic_search(req.query, req.product_catalog)
        return AISearchResponse(
            results=[AISearchResult(**result)]
        )
    except Exception as e:
        logger.error(f"AI search failed: {e}")
        raise HTTPException(status_code=500, detail=f"智能搜索失败: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
