from pydantic import BaseModel


class ProductResult(BaseModel):
    id: int
    title: str
    category: str
    sub_category: str
    article_type: str
    color: str
    price: float
    image_url: str
    similarity_score: float
    explanation: str = ""


class SearchResponse(BaseModel):
    results: list[ProductResult]
    query_time_ms: float