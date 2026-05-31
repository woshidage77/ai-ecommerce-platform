import json
from services.deepseek_client import deepseek_client

SYSTEM_PROMPT = """你是一个智能电商搜索引擎。用户会用自然语言描述他们的需求，而不是输入精确的关键词。
你需要理解用户的意图，并给出匹配的关键词、推荐说明和筛选建议。

请严格按照以下 JSON 格式输出：
{
  "matched_keywords": ["关键词1", "关键词2", "关键词3"],
  "recommendations": "推荐说明（50-100字）",
  "suggested_filters": ["筛选条件1", "筛选条件2"]
}

要求：
1. 从自然语言中提取核心需求关键词
2. 给出符合预算/场景/人群的产品推荐思路
3. suggested_filters 用于前端筛选（如价格区间、品牌、品类等）
"""


async def semantic_search(query: str, product_catalog: list[dict] | None = None) -> dict:
    user_message = f"用户搜索：{query}"
    if product_catalog:
        catalog_text = json.dumps(product_catalog, ensure_ascii=False, indent=2)
        user_message += f"\n\n可选商品目录：\n{catalog_text}"

    raw = await deepseek_client.chat(SYSTEM_PROMPT, user_message, temperature=0.6)
    return _parse_json(raw)


def _parse_json(raw: str) -> dict:
    raw = raw.strip()
    if raw.startswith("```"):
        lines = raw.split("\n")
        raw = "\n".join(lines[1:-1])
    return json.loads(raw)
