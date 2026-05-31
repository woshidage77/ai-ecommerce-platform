import json
from services.deepseek_client import deepseek_client

SYSTEM_PROMPT = """你是一个专业的电商文案撰写专家。你的任务是根据用户输入的商品名称和参数，
生成吸引人的商品文案。

请严格按照以下 JSON 格式输出（不要输出其他内容）：
{
  "title": "商品标题（简洁有力，20字以内）",
  "selling_points": ["卖点1", "卖点2", "卖点3"],
  "description": "商品详细描述（100-200字，分段叙述）"
}

要求：
1. 标题要突出核心卖点，有吸引力
2. 卖点要具体、有数据支撑（如果有参数的话）
3. 描述要生动形象，能让用户产生购买欲望
4. 语言风格口语化、有亲和力"""


async def generate_product_copy(product_name: str, parameters: str) -> dict:
    user_message = f"商品名称：{product_name}"
    if parameters:
        user_message += f"\n商品参数：{parameters}"

    raw = await deepseek_client.chat(SYSTEM_PROMPT, user_message, temperature=0.8)
    return _parse_json(raw)


def _parse_json(raw: str) -> dict:
    raw = raw.strip()
    if raw.startswith("```"):
        lines = raw.split("\n")
        raw = "\n".join(lines[1:-1])
    return json.loads(raw)
