"""
Database service for retrieving product metadata from CSV.
(Using CSV for simplicity; can be swapped for SQLite/PostgreSQL later.)
"""

import pandas as pd
from pathlib import Path
import logging

logger = logging.getLogger(__name__)

PRODUCTS_CSV = Path("backend/data/products.csv")


class DatabaseService:
    def __init__(self):
        self.df = pd.read_csv(PRODUCTS_CSV)
        logger.info(f"Loaded {len(self.df)} products from database.")

    def get_products_by_ids(self, product_ids: list[int]) -> list[dict]:
        """Return product metadata for a list of IDs."""
        results = []
        for pid in product_ids:
            row = self.df[self.df["id"] == pid]
            if row.empty:
                continue
            row = row.iloc[0]
            results.append({
                "id": int(row["id"]),
                "title": row["productDisplayName"],
                "category": row["masterCategory"],
                "sub_category": row["subCategory"],
                "article_type": row["articleType"],
                "color": row["baseColour"],
                "price": float(row["price"]),
                "image_url": f"/images/{int(row['id'])}.jpg"
            })
        return results