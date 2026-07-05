"""
LLM Service.
Uses Groq to generate structured similarity explanations.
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
                max_tokens=120,
                messages=[{
                    "role": "user",
                    "content": (
                        f"A user searched for a fashion product. "
                        f"Result: '{product['title']}' - {product['color']} {product['article_type']} in {product['category']}.\n\n"
                        f"Respond in exactly this format, no extra text:\n"
                        f"MATCHES: [one similarity point] | [one similarity point]\n"
                        f"DIFFERENCE: [one key difference in under 12 words]"
                    ),
                }],
            )
            return response.choices[0].message.content.strip()
        except Exception as e:
            logger.error(f"LLM error for product {product['id']}: {e}")
            return "MATCHES: Similar style | Similar color\nDIFFERENCE: Minor design variations"