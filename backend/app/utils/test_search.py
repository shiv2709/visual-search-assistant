"""
Quick test: encode a product image and search for similar products.
"""

import sys
import pandas as pd
from pathlib import Path

sys.path.append(".")
from backend.app.services.clip_service import CLIPService
from backend.app.services.faiss_service import FAISSService

IMAGES_DIR = Path("backend/data/images")
PRODUCTS_CSV = Path("backend/data/products.csv")

df = pd.read_csv(PRODUCTS_CSV)

# Use the first product image as the query
query_id = df["id"].iloc[0]
query_image_path = IMAGES_DIR / f"{query_id}.jpg"

print(f"Query product: {df['productDisplayName'].iloc[0]}")
print("-" * 50)

clip = CLIPService()
faiss_service = FAISSService()
faiss_service.load_index()

embedding = clip.encode_image_from_path(query_image_path)
results = faiss_service.search(embedding, top_k=5)

for i, result in enumerate(results):
    product = df[df["id"] == result["product_id"]].iloc[0]
    print(f"{i+1}. {product['productDisplayName']}")
    print(f"   Category: {product['masterCategory']} > {product['articleType']}")
    print(f"   Score: {result['similarity_score']:.4f}")
    print()