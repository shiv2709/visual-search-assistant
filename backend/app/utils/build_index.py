"""
Builds the FAISS index from saved embeddings.
Run once after generate_embeddings.py.
"""

import logging
import sys

sys.path.append(".")
from backend.app.services.faiss_service import FAISSService

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(message)s")
logger = logging.getLogger(__name__)


if __name__ == "__main__":
    service = FAISSService()
    service.build_index()
    logger.info("Index saved to backend/data/index/faiss.index")