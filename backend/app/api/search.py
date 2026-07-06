"""
Search API endpoint.
Accepts an uploaded image and returns Top-5 similar products with AI explanations.
"""

import time
import os
import base64
import asyncio
import logging
from pathlib import Path
from fastapi import APIRouter, UploadFile, File, HTTPException
from PIL import Image
import io

from backend.app.services.clip_service import CLIPService
from backend.app.services.faiss_service import FAISSService
from backend.app.services.database_service import DatabaseService
from backend.app.services.llm_service import LLMService
from backend.app.models.schemas import SearchResponse, ProductResult

logger = logging.getLogger(__name__)
router = APIRouter()

os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"

clip_service = CLIPService()
faiss_service = FAISSService()
faiss_service.load_index()
db_service = DatabaseService()
llm_service = LLMService()


@router.post("/search", response_model=SearchResponse)
async def search_similar_products(file: UploadFile = File(...)):
    """Upload an image and return the Top-5 most visually similar products."""

    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image.")

    start_time = time.time()

    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")
    except Exception:
        raise HTTPException(status_code=400, detail="Could not process image.")

    embedding = clip_service.encode_image(image)
    search_results = faiss_service.search(embedding, top_k=20)

    product_ids = [r["product_id"] for r in search_results]
    scores = {r["product_id"]: r["similarity_score"] for r in search_results}

    products = db_service.get_products_by_ids(product_ids)

    products = [
        p for p in products
        if Path(f"backend/data/images/{p['id']}.jpg").exists()
        and p["id"] not in [1852, 2286]
    ][:9]

    query_b64 = base64.b64encode(contents).decode("utf-8")
    explanations = await asyncio.gather(*[
        llm_service.explain_one(query_b64, p) for p in products
    ])

    results = [
        ProductResult(
            **p,
            similarity_score=scores[p["id"]],
            explanation=explanations[i] if i < len(explanations) else ""
        )
        for i, p in enumerate(products)
    ]

    query_time_ms = (time.time() - start_time) * 1000

    return SearchResponse(results=results, query_time_ms=round(query_time_ms, 2))