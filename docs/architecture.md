# Visual Search Assistant — Architecture

## Problem
Users need to find visually similar retail products by uploading an image,
without knowing the product name or category.

## Solution
A multimodal AI pipeline that converts images to embeddings, searches a
vector database, and uses an LLM to explain matches in plain English.

## Data Flow

1. User uploads product image via React frontend
2. FastAPI backend receives image
3. CLIP model encodes image → 512-dimensional embedding vector
4. FAISS searches pre-built index → Top-5 nearest product IDs + scores
5. SQLite returns product metadata (title, price, category, attributes)
6. Multimodal LLM generates natural language explanation for each match
7. Backend returns structured JSON response
8. React displays results in a similarity card grid

## Component Responsibilities

| Component        | Technology              | Responsibility                        |
|------------------|-------------------------|---------------------------------------|
| Frontend         | React + Vite + Tailwind | Upload UI, results display            |
| API Layer        | FastAPI                 | Request handling, validation, routing |
| Embedding        | CLIP (OpenCLIP)         | Image → vector conversion             |
| Vector Search    | FAISS                   | Nearest-neighbor similarity search    |
| Metadata Store   | SQLite                  | Product titles, prices, categories    |
| Explanation      | Multimodal LLM          | Natural language similarity reasoning |

## Key Design Decisions

- **CLIP over CNNs**: CLIP embeddings are semantic, not pixel-level.
  A red sneaker and a red boot will be close in embedding space
  because CLIP understands concepts, not just colors.

- **FAISS over brute-force**: At 10,000+ products, brute-force cosine
  similarity becomes slow. FAISS runs approximate nearest-neighbor
  search in milliseconds.

- **SQLite first**: Keeps the project portable and zero-config.
  Can migrate to PostgreSQL for production without changing the API.

- **Separation of concerns**: Each service (CLIP, FAISS, LLM) is its
  own module. Swapping OpenAI for a local LLM only requires changing
  one file.