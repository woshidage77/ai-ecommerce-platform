from pydantic import BaseModel, Field
from typing import Optional, List


class ProductCopyRequest(BaseModel):
    product_name: str = Field(..., description="商品名称", min_length=1)
    parameters: Optional[str] = Field(default="", description="商品参数/属性")


class ProductCopyResponse(BaseModel):
    title: str = Field(..., description="生成的商品标题")
    selling_points: List[str] = Field(..., description="核心卖点列表")
    description: str = Field(..., description="商品详情描述")


class CustomerServiceRequest(BaseModel):
    product_info: str = Field(..., description="商品信息上下文")
    question: str = Field(..., description="用户问题", min_length=1)


class CustomerServiceResponse(BaseModel):
    answer: str = Field(..., description="AI 生成的回复")


class AISearchRequest(BaseModel):
    query: str = Field(..., description="自然语言搜索查询", min_length=1)
    product_catalog: Optional[List[dict]] = Field(default=None, description="可选的商品目录上下文")


class AISearchResult(BaseModel):
    matched_keywords: List[str] = Field(default_factory=list, description="匹配的关键词")
    recommendations: str = Field(..., description="AI 推荐说明")
    suggested_filters: List[str] = Field(default_factory=list, description="建议的筛选条件")


class AISearchResponse(BaseModel):
    results: List[AISearchResult] = Field(default_factory=list)


class HealthResponse(BaseModel):
    status: str
    version: str
