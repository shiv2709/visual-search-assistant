"""
Generates CLIP embeddings for all product images and saves them to disk.
Run once after prepare_dataset.py.
"""

import numpy as np
import pandas as pd
from pathlib import Path
import logging
import sys

sys.path.append(".")
from backend.app.services.clip_service import CLIPService

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(message)s")
logger = logging.getLogger(__name__)

IMAGES_DIR = Path("backend/data/images")
PRODUCTS_CSV = Path("backend/data/products.csv")
EMBEDDINGS_OUT = Path("backend/data/index/embeddings.npy")
IDS_OUT = Path("backend/data/index/product_ids.npy")


def generate():
    df = pd.read_csv(PRODUCTS_CSV)
    clip = CLIPService()

    embeddings = []
    valid_ids = []
    failed = 0

    logger.info(f"Generating embeddings for {len(df)} products...")

    for i, row in df.iterrows():
        image_path = IMAGES_DIR / f"{row['id']}.jpg"
        try:
            embedding = clip.encode_image_from_path(image_path)
            embeddings.append(embedding[0])
            valid_ids.append(row["id"])
        except Exception as e:
            logger.warning(f"Skipping {row['id']}: {e}")
            failed += 1

        if (i + 1) % 100 == 0:
            logger.info(f"Processed {i + 1}/{len(df)} images...")

    embeddings_array = np.array(embeddings, dtype=np.float32)
    ids_array = np.array(valid_ids)

    EMBEDDINGS_OUT.parent.mkdir(parents=True, exist_ok=True)
    np.save(EMBEDDINGS_OUT, embeddings_array)
    np.save(IDS_OUT, ids_array)

    logger.info(f"Saved {len(valid_ids)} embeddings → shape {embeddings_array.shape}")
    logger.info(f"Failed: {failed}")
    logger.info("Done.")


if __name__ == "__main__":
    generate()