"""
Dataset preparation script.
Reads styles.csv, filters valid products, and copies images to the working
data directory. Run once before building the FAISS index.
"""

import shutil
import pandas as pd
from pathlib import Path
import logging

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(message)s")
logger = logging.getLogger(__name__)

# Paths
RAW_DIR = Path("backend/data/raw")
IMAGES_SRC = RAW_DIR / "images"
STYLES_CSV = RAW_DIR / "styles.csv"
IMAGES_DST = Path("backend/data/images")
PROCESSED_CSV = Path("backend/data/products.csv")

MAX_PRODUCTS = 1000


def prepare():
    logger.info("Loading styles.csv...")
    df = pd.read_csv(STYLES_CSV, on_bad_lines="skip")

    logger.info(f"Raw dataset size: {len(df)} products")
    logger.info(f"Columns: {list(df.columns)}")

    # Keep only the columns we need
    df = df[["id", "productDisplayName", "masterCategory",
             "subCategory", "articleType", "baseColour"]].copy()

    # Add placeholder price since dataset doesn't include it
    df["price"] = 0.0

    # Drop rows with missing values
    df = df.dropna()

    # Only keep products that have a corresponding image
    def image_exists(product_id):
        return (IMAGES_SRC / f"{product_id}.jpg").exists()

    logger.info("Filtering products with valid images...")
    df["has_image"] = df["id"].apply(image_exists)
    df = df[df["has_image"]].drop(columns=["has_image"])

    # Limit to MAX_PRODUCTS
    df = df.head(MAX_PRODUCTS).reset_index(drop=True)
    logger.info(f"Using {len(df)} products after filtering")

    # Copy images to working directory
    IMAGES_DST.mkdir(parents=True, exist_ok=True)
    copied = 0
    for product_id in df["id"]:
        src = IMAGES_SRC / f"{product_id}.jpg"
        dst = IMAGES_DST / f"{product_id}.jpg"
        if not dst.exists():
            shutil.copy(src, dst)
            copied += 1

    logger.info(f"Copied {copied} images to {IMAGES_DST}")

    # Save processed metadata
    df.to_csv(PROCESSED_CSV, index=False)
    logger.info(f"Saved product metadata to {PROCESSED_CSV}")
    logger.info("Dataset preparation complete.")
    logger.info(f"\nSample:\n{df.head(3).to_string()}")


if __name__ == "__main__":
    prepare()