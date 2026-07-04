"""
LLM Service.
Uses Groq (free tier) to generate explanations for why products are visually similar.
Text-only for speed.
"""

import logging
from groq import AsyncGroq

logger = logging.getLogger(__name__)


class LLMService:
    def __init__(self):
        import os
        self.client = AsyncGroq(api_key=os.environ.get("GROQ_API_KEY"))
        self.model = "llama-3.1-8b-instant"

    async def explain_one(self, query_b64: str, product: dict) -> str:
        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                max_tokens=80,
                messages=[{
                    "role": "user",
                    "content": (
                        f"A user searched for a fashion product. "
                        f"The result is: '{product['title']}' - "
                        f"a {product['color']} {product['article_type']} in the {product['category']} category. "
                        f"In exactly 2 sentences, explain why this could be visually similar to what the user searched for "
                        f"and mention one key difference."
                    ),
                }],
            )
            return response.choices[0].message.content.strip()
        except Exception as e:
            logger.error(f"LLM error for product {product['id']}: {e}")
            return "Explanation unavailable."