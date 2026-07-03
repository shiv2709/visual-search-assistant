"""
Search API endpoint.
Accepts an uploaded image and returns Top-5 similar products.
"""

import time
import os
import logging
from fastapi import APIRouter, UploadFile, File, HTTPException
from PIL import Image
import io

from backend.app.services.clip_service import CLIPService
from backend.app.services.faiss_service import FAISSService
from backend.app.services.database_service import DatabaseService
from backend.app.models.schemas import SearchResponse, ProductResult

logger = logging.getLogger(__name__)
router = APIRouter()

os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"

# Load services once at startup
clip_service = CLIPService()
faiss_service = FAISSService()
faiss_service.load_index()
db_service = DatabaseService()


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
    search_results = faiss_service.search(embedding, top_k=5)

    product_ids = [r["product_id"] for r in search_results]
    scores = {r["product_id"]: r["similarity_score"] for r in search_results}

    products = db_service.get_products_by_ids(product_ids)

    results = [
        ProductResult(**p, similarity_score=scores[p["id"]])
        for p in products
    ]

    query_time_ms = (time.time() - start_time) * 1000

    return SearchResponse(results=results, query_time_ms=round(query_time_ms, 2))