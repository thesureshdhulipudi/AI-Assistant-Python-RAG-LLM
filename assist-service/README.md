# Assist Service - Backend API

FastAPI backend for the AIAssist application. Provides RESTful API endpoints for semantic search and AI-powered question answering using OpenAI's GPT-4 and Qdrant vector database.

## 📋 Overview

The backend service handles:
- Document ingestion and vector embedding
- Semantic search through company documents
- Integration with OpenAI GPT-4 API
- Query processing and response generation
- Markdown formatted responses

## 🛠️ Technology Stack

| Component | Package | Version | Purpose |
|-----------|---------|---------|---------|
| **Framework** | FastAPI | 0.104+ | Modern async web framework |
| **Server** | Uvicorn | 0.24+ | ASGI server |
| **Validation** | Pydantic | 2.0+ | Request/response validation |
| **LLM** | OpenAI | 1.0+ | GPT-4o-mini integration |
| **Vector DB** | Qdrant-client | 2.4+ | Semantic search |
| **Environment** | python-dotenv | 1.0+ | Config management |

## 📦 Project Structure

```
assist-service/
├── .env                          # Environment variables
├── .venv/                        # Python virtual environment
├── main.py                       # FastAPI application entry point
├── requirements.txt              # Python dependencies
├── docker-compose.yml            # Docker orchestration
│
├── api/                          # API route handlers
│   └── assist_api.py            # /api/v1/assistant endpoints
│
├── services/                     # Business logic layer
│   └── assist_service.py        # Core assistant logic
│
├── vector/                       # Vector embedding & search
│   ├── embedding.py             # Generate embeddings from text
│   ├── ingest.py                # Load & process documents
│   └── qdrant_client.py         # Vector database operations
│
├── utils/                        # Utility functions
│   └── chunker.py               # Split documents into chunks
│
├── scripts/                      # Utility scripts
│   └── data_load.py             # Batch load documents
│
└── docs/                         # Documentation & data
    └── TechPeopleAI.txt         # Sample company documents
```

## 🚀 Quick Start

### Prerequisites

- Python 3.9+
- OpenAI API Key
- Qdrant server (Docker recommended)

### 1. Environment Setup

```bash
# Create virtual environment
python -m venv .venv

# Activate virtual environment
.venv\Scripts\activate  # Windows
source .venv/bin/activate  # macOS/Linux

# Install dependencies
pip install -r requirements.txt
```

### 2. Configuration

Create `.env` file in `assist-service/` directory:

```env
# OpenAI Configuration
OPENAI_API_KEY=sk-your-key-here

# Qdrant Vector Database
QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=

# Optional: Database Configuration
DATABASE_URL=postgresql://user:password@localhost/aiassist
```

### 3. Start Qdrant Vector Database

```bash
# Using Docker Compose (recommended)
docker-compose up -d

# Or manually with Docker
docker run -p 6333:6333 qdrant/qdrant
```

### 4. Run FastAPI Server

```bash
uvicorn main:app --reload --port 8000
```

Server starts at: `http://localhost:8000`

**API Documentation:**
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## 📡 API Endpoints

### Assistant Endpoints

**Base URL:** `/api/v1/assistant`

#### POST `/ask`
Ask the assistant a question.

**Request:**
```json
{
  "question": "What is our company policy on remote work?"
}
```

**Response:**
```json
{
  "answer": "## Company Remote Work Policy\n\nOur company supports flexible work arrangements..."
}
```

**cURL Example:**
```bash
curl -X POST "http://localhost:8000/api/v1/assistant/ask" \
  -H "Content-Type: application/json" \
  -d '{"question": "Tell me about company policies"}'
```

## 🔄 Application Flow

```
User Query
    ↓
[API Route Handler - assist_api.py]
    ↓
[AssistantService.ask()]
    ├─→ search() → Search Qdrant for context
    │       ↓
    │   get_embeddings() → Convert query to vector
    │       ↓
    │   qdrant_client.query_points() → Semantic search
    │       ↓
    │   Return top 3 relevant documents
    │
    └─→ GPT-4o-mini API call with context
            ↓
        Generate markdown response
            ↓
Return to client
```

## 📚 Core Modules

### `main.py` - Application Entry Point

Sets up FastAPI application with:
- CORS middleware
- API route registration
- Server configuration

```python
from fastapi import FastAPI
from api.assist_api import router

app = FastAPI(title="AIAssist API")
app.include_router(router)
```

### `api/assist_api.py` - API Routes

Defines all API endpoints:

```python
@router.post("/ask")
def ask(req: QueryRequest):
    answer = service.ask(req.question)
    return {"answer": answer}
```

### `services/assist_service.py` - Business Logic

**Key Methods:**

- `search(query: str)` - Find relevant documents
  - Converts query to embedding
  - Searches Qdrant for similar documents
  - Returns top 3 results

- `ask(question: str)` - Generate response
  - Retrieves context via search()
  - Sends to GPT-4o-mini with context
  - Returns formatted markdown response

### `vector/embedding.py` - Vector Embeddings

**Key Function:**

```python
def get_embeddings(texts: List[str]) -> List[List[float]]
```

Converts text to vector embeddings using OpenAI's embedding model.

### `vector/qdrant_client.py` - Vector Database

Manages connection to Qdrant:

```python
client.query_points(
    collection_name="company_docs",
    query=query_vector,
    limit=3,
    with_payload=["text"]
)
```

### `vector/ingest.py` - Document Ingestion

Loads and processes documents:
- Reads documents
- Splits into chunks
- Generates embeddings
- Stores in Qdrant

### `utils/chunker.py` - Document Chunking

Splits large documents into manageable chunks:
- Chunk size control
- Overlap for context continuity
- Preserves document structure

## 🔧 Configuration

### Environment Variables

```env
# Required
OPENAI_API_KEY=sk-...

# Qdrant Configuration
QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=           # Only for cloud instances

# Optional
DATABASE_URL=              # For future database integration
LOG_LEVEL=INFO            # DEBUG, INFO, WARNING, ERROR
```

### OpenAI Model Configuration

In `services/assist_service.py`:

```python
model="gpt-4o-mini",
max_tokens=2000,
temperature=0.7
```

Adjust these for:
- **model**: Different GPT models (gpt-4, gpt-3.5-turbo, etc.)
- **max_tokens**: Response length control
- **temperature**: Creativity level (0-1)

## 📊 Data Loading

### Load Sample Documents

```bash
# Run data load script
python scripts/data_load.py
```

This:
1. Reads documents from `docs/` folder
2. Generates embeddings
3. Stores in Qdrant collection `company_docs`

### Custom Document Ingestion

```python
from vector.ingest import ingest_documents

ingest_documents(
    documents=["doc1.txt", "doc2.txt"],
    collection_name="company_docs"
)
```

## 🐛 Debugging

### Enable Debug Logging

```python
import logging
logging.basicConfig(level=logging.DEBUG)
```

### Check Qdrant Connection

```bash
curl http://localhost:6333/health
```

Response should be:
```json
{"status":"ok"}
```

### Verify API

```bash
curl http://localhost:8000/docs
```

## 🧪 Testing

### Test with cURL

```bash
# Basic query
curl -X POST "http://localhost:8000/api/v1/assistant/ask" \
  -H "Content-Type: application/json" \
  -d '{"question": "What is your company name?"}'

# Multi-word query
curl -X POST "http://localhost:8000/api/v1/assistant/ask" \
  -H "Content-Type: application/json" \
  -d '{"question": "Tell me about employee benefits and compensation packages"}'
```

### Test with Python

```python
import requests

response = requests.post(
    "http://localhost:8000/api/v1/assistant/ask",
    json={"question": "What are company policies?"}
)
print(response.json())
```

## 📈 Performance Tuning

### Optimize Search

In `services/assist_service.py`:

```python
results = client.query_points(
    collection_name="company_docs",
    query=query_vector,
    limit=5,              # Increase for more results
    score_threshold=0.5   # Higher for stricter matching
)
```

### Adjust Token Usage

```python
response = openai_client.chat.completions.create(
    model="gpt-4o-mini",
    max_tokens=1000,      # Lower = faster, less detailed
    temperature=0.5       # Lower = more consistent
)
```

## 🚢 Production Deployment

### Using Gunicorn with Uvicorn Workers

```bash
pip install gunicorn

gunicorn main:app \
  --workers 4 \
  --worker-class uvicorn.workers.UvicornWorker \
  --bind 0.0.0.0:8000
```

### Docker Deployment

```bash
docker build -t aiassist-backend .
docker run -p 8000:8000 --env-file .env aiassist-backend
```

### Environment Variables for Production

```env
OPENAI_API_KEY=your_production_key
QDRANT_URL=https://your-qdrant-cloud-url
QDRANT_API_KEY=your_api_key
DATABASE_URL=production_db_url
LOG_LEVEL=INFO
```

## 📝 Common Tasks

### Update Dependencies

```bash
pip install --upgrade -r requirements.txt
```

### Add New Dependency

```bash
pip install package_name
pip freeze > requirements.txt
```

### Clear Qdrant Collection

```bash
curl -X DELETE "http://localhost:6333/collections/company_docs"
```

## 🔐 Security Considerations

- Keep `OPENAI_API_KEY` in `.env` (never commit)
- Use HTTPS in production
- Implement rate limiting for API endpoints
- Validate all input sanitization
- Secure Qdrant with authentication
- Consider API key rotation strategy

## 📞 Troubleshooting

**Issue: Qdrant connection refused**
```
Solution: docker-compose up -d
Check status: docker ps | grep qdrant
```

**Issue: OpenAI API rate limit**
```
Solution: Implement request throttling
Add exponential backoff in retry logic
```

**Issue: Embedding dimension mismatch**
```
Solution: Ensure all embeddings use same model
Verify in embedding.py model settings
```

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)
- [Qdrant Documentation](https://qdrant.tech/documentation/)
- [Uvicorn Documentation](https://www.uvicorn.org/)

---

**Last Updated:** April 2026  
**Version:** 1.0.0
