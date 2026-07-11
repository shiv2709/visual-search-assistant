"""
Visual Search Assistant — Backend Entry Point
"""

import os
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"

from backend.app.api.search import router as search_router

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(message)s")

app = FastAPI(
    title="Visual Search Assistant",
    description="Upload a product image to find visually similar products.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "https://visual-search-assistant-rho.vercel.app"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/images", StaticFiles(directory="backend/data/images"), name="images")
app.include_router(search_router, prefix="/api")


@app.get("/health")
def health():
    return {"status": "ok"}