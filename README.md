# Visual Search Assistant

> Upload any retail product image and instantly find the 5 most visually similar products — with AI-generated explanations.

![Python](https://img.shields.io/badge/Python-3.10-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.111-green)
![React](https://img.shields.io/badge/React-18-blue)
![CLIP](https://img.shields.io/badge/CLIP-OpenAI-orange)
![FAISS](https://img.shields.io/badge/FAISS-Meta-red)

---

## What It Does

1. User uploads a product image
2. CLIP encodes the image into a 512-dimensional embedding vector
3. FAISS searches 1,000 product vectors for nearest neighbors
4. Top-5 most similar products are retrieved with similarity scores
5. Groq LLM generates a natural language explanation for each match

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Python, FastAPI |
| Embeddings | OpenCLIP (ViT-B-32) |
| Vector Search | FAISS (IndexFlatIP) |
| LLM | Groq (llama-3.1-8b-instant) |
| Dataset | Fashion Product Images (Kaggle) |

---

## Project Structure
---

## Local Setup

### Prerequisites
- Python 3.10+
- Node.js 18+
- Groq API key (free at console.groq.com)

### Backend

```bash
python3 -m venv venv
source venv/bin/activate
pip install -r backend/requirements.txt

export GROQ_API_KEY="your-key"
export KMP_DUPLICATE_LIB_OK=TRUE

python3 backend/app/utils/prepare_dataset.py
python3 backend/app/utils/generate_embeddings.py
python3 backend/app/utils/build_index.py

uvicorn backend.main:app --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Key Engineering Decisions

**CLIP over CNNs** — CLIP embeddings are semantic. A red sneaker and red boot are close in vector space because CLIP understands concepts, not just pixels.

**FAISS over brute-force** — At scale, FAISS runs approximate nearest-neighbor search in milliseconds vs seconds for brute-force cosine similarity.

**Groq for LLM** — Free tier, fast inference (~400ms), sufficient for demo and production MVP.

**Modular services** — Each component (CLIP, FAISS, LLM) is an independent service. Swapping GPT-4o for Groq required changing only one file.

---

## Resume Bullet Points

- Built a multimodal visual search engine using CLIP embeddings and FAISS vector database, achieving sub-700ms search across 1,000 products
- Integrated Groq LLM to generate natural language explanations for visual similarity, demonstrating end-to-end AI pipeline design
- Designed a modular FastAPI backend with React frontend, following production engineering standards with proper separation of concerns