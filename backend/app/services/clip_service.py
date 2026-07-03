"""
CLIP Embedding Service.
Loads the CLIP model once and provides methods to encode images into vectors.
"""

import torch
import open_clip
import numpy as np
from PIL import Image
from pathlib import Path
import logging

logger = logging.getLogger(__name__)


class CLIPService:
    def __init__(self, model_name: str = "ViT-B-32", pretrained: str = "openai"):
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        logger.info(f"Loading CLIP model on {self.device}...")

        self.model, _, self.preprocess = open_clip.create_model_and_transforms(
            model_name, pretrained=pretrained
        )
        self.model.eval()
        self.model.to(self.device)
        logger.info("CLIP model loaded.")

    def encode_image(self, image: Image.Image) -> np.ndarray:
        """Encode a PIL Image into a normalized embedding vector."""
        image_tensor = self.preprocess(image).unsqueeze(0).to(self.device)
        with torch.no_grad():
            embedding = self.model.encode_image(image_tensor)
            embedding = embedding / embedding.norm(dim=-1, keepdim=True)
        return embedding.cpu().numpy().astype(np.float32)

    def encode_image_from_path(self, image_path: Path) -> np.ndarray:
        """Load an image from disk and encode it."""
        image = Image.open(image_path).convert("RGB")
        return self.encode_image(image)