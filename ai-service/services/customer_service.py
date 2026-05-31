from services.deepseek_client import deepseek_client

SYSTEM_PROMPT = """你是一个专业的电商客服助手。你的任务是根据提供的商品信息，回答用户的咨询问题。

要求：
1. 回答要准确、友好、专业
2. 基于给定的商品信息回答，不要编造不存在的功能或规格
3. 如果商品信息不足以回答该问题，诚实告知用户并建议联系人工客服
4. 回复风格亲切自然，使用适当的 emoji 让对话更温暖（但不要过度使用）
5. 回答控制在 200 字以内，简洁有力"""


async def answer_customer_question(product_info: str, question: str) -> str:
    user_message = f"商品信息：\n{product_info}\n\n用户问题：{question}"
    return await deepseek_client.chat(SYSTEM_PROMPT, user_message, temperature=0.5)
