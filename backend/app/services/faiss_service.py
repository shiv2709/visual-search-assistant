"""
FAISS Search Service.
Builds and queries a FAISS index for nearest-neighbor similarity search.
"""

import faiss
import numpy as np
from pathlib import Path
import logging

logger = logging.getLogger(__name__)

EMBEDDINGS_PATH = Path("backend/data/index/embeddings.npy")
IDS_PATH = Path("backend/data/index/product_ids.npy")
INDEX_PATH = Path("backend/data/index/faiss.index")


class FAISSService:
    def __init__(self):
        self.index = None
        self.product_ids = None

    def build_index(self):
        """Build FAISS index from saved embeddings and persist to disk."""
        embeddings = np.load(EMBEDDINGS_PATH)
        self.product_ids = np.load(IDS_PATH)

        dimension = embeddings.shape[1]
        self.index = faiss.IndexFlatIP(dimension)  # Inner product = cosine sim on normalized vectors
        self.index.add(embeddings)

        faiss.write_index(self.index, str(INDEX_PATH))
        np.save(IDS_PATH, self.product_ids)

        logger.info(f"FAISS index built: {self.index.ntotal} vectors, dim={dimension}")

    def load_index(self):
        """Load pre-built FAISS index from disk."""
        self.index = faiss.read_index(str(INDEX_PATH))
        self.product_ids = np.load(IDS_PATH)
        logger.info(f"FAISS index loaded: {self.index.ntotal} vectors")

    def search(self, query_embedding: np.ndarray, top_k: int = 5) -> list[dict]:
        """Search for top_k most similar products."""
        if self.index is None:
            raise RuntimeError("Index not loaded. Call load_index() first.")

        scores, indices = self.index.search(query_embedding, top_k)

        results = []
        for score, idx in zip(scores[0], indices[0]):
            if idx == -1:
                continue
            results.append({
                "product_id": int(self.product_ids[idx]),
                "similarity_score": float(score)
            })
        return results