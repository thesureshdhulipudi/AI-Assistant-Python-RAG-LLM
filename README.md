# AIAssist - AI-Powered Company Assistant

A full-stack application that combines a Python FastAPI backend with a React frontend to provide AI-powered assistance to company employees. The system uses vector embeddings, semantic search, and GPT-4 to answer questions based on company documents.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Architecture & Flow](#architecture--flow)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)

---

## 🎯 Project Overview

AIAssist is designed to:
- Ingest company documents and create vector embeddings
- Store embeddings in a vector database (Qdrant)
- Provide semantic search capabilities
- Answer user queries using GPT-4 with context from company documents
- Display formatted responses with markdown support in the UI

---

## 🏗️ Architecture & Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER INTERFACE (React)                    │
│  - ChatWidget Component                                          │
│  - Real-time message display with markdown formatting            │
│  - Message history                                               │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTP
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│                    FastAPI Backend                               │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Assist API Router (/api/v1/assistant)                   │  │
│  │ - POST /ask - Process user questions                    │  │
│  └──────────────────────────────────────────────────────────┘  │
│                             ↓                                    │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Assistant Service                                        │  │
│  │ - search() - Retrieve context from vector DB            │  │
│  │ - ask() - Generate response using GPT-4                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                             ↓ ↓                                  │
│          ┌──────────────────┴──────────────────┐                │
│          ↓                                     ↓                 │
│  ┌──────────────────┐             ┌──────────────────┐         │
│  │ Vector Embedding │             │   OpenAI GPT-4   │         │
│  │ - get_embeddings │             │ - Generate text  │         │
│  └──────────────────┘             └──────────────────┘         │
│          ↓                                                       │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Qdrant Vector Database Client                           │  │
│  │ - query_points() - Semantic search                      │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│                    External Services                             │
│  ┌──────────────────┐              ┌──────────────────┐        │
│  │ Qdrant Server    │              │ OpenAI API       │        │
│  │ Vector Database  │              │ GPT-4o-mini      │        │
│  └──────────────────┘              └──────────────────┘        │
└─────────────────────────────────────────────────────────────────┘
```

### Query Flow (Step-by-Step)

1. **User sends question** → Frontend sends to `/api/v1/assistant/ask`
2. **Search** → Backend searches Qdrant for relevant company documents
3. **Embed** → User question converted to vector embedding
4. **Retrieve** → Top 3 relevant document chunks retrieved
5. **Generate** → Context + Question sent to GPT-4o-mini
6. **Format** → Response generated with markdown formatting
7. **Display** → Frontend parses markdown and renders formatted UI

---

## 🛠️ Tech Stack

### Backend

| Package | Version | Purpose |
|---------|---------|---------|
| FastAPI | 0.104+ | Web framework & API server |
| Uvicorn | 0.24+ | ASGI server for FastAPI |
| Pydantic | 2.0+ | Data validation & serialization |
| OpenAI | 1.0+ | GPT-4 API integration |
| Qdrant-client | 2.4+ | Vector database client |
| Python-dotenv | 1.0+ | Environment variable management |

### Frontend

| Package | Version | Purpose |
|---------|---------|---------|
| React | 18.2.0 | UI library |
| React-DOM | 18.2.0 | React rendering for web |
| Axios | 1.6.0 | HTTP client |
| Bootstrap | 5.3.3 | CSS framework |
| React-Markdown | 8.0.7 | Markdown to HTML rendering |
| React-Scripts | 5.0.1 | Build tools for React |

### Infrastructure

| Service | Purpose |
|---------|---------|
| Qdrant Vector DB | Semantic search & embeddings storage |
| OpenAI API | LLM for generating responses |
| Docker/Docker-Compose | Containerization & orchestration |

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:
- **Python 3.9+** (for backend)
- **Node.js 16+** (for frontend)
- **Git** (for version control)
- **Docker & Docker-Compose** (optional, for containerized setup)

### Required API Keys

1. **OpenAI API Key** - Get from [OpenAI Platform](https://platform.openai.com/api-keys)
2. **Qdrant Access** - Local Qdrant instance (via Docker) or Qdrant Cloud

---

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
cd d:\Code\python\AIAssist
```

### Step 2: Backend Setup

#### 2a. Create Virtual Environment

```bash
cd assist-service
python -m venv .venv
```

#### 2b. Activate Virtual Environment

**Windows:**
```bash
.venv\Scripts\activate
```

**macOS/Linux:**
```bash
source .venv/bin/activate
```

#### 2c. Install Dependencies

```bash
pip install -r requirements.txt
```

#### 2d. Configure Environment Variables

Create a `.env` file in `assist-service/` folder:

```env
OPENAI_API_KEY=your_openai_api_key_here
QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=optional_if_using_qdrant_cloud
```

#### 2e. Start Qdrant Vector Database (Docker)

```bash
docker-compose up -d
```

This starts:
- Qdrant vector database on `http://localhost:6333`
- PostgreSQL database (if configured)

### Step 3: Frontend Setup

#### 3a. Navigate to Frontend Directory

```bash
cd ../assist-ui
```

#### 3b. Install Dependencies

```bash
npm install
```

#### 3c. Configure API Endpoint

Check [src/config/uiConfig.js](assist-ui/src/config/uiConfig.js) and ensure it points to your backend:

```javascript
const API_BASE_URL = 'http://localhost:8000';
```

---

## 🏃 Running the Application

### Option 1: Manual Run

#### Terminal 1 - Backend Server

```bash
cd assist-service

# Activate virtual environment (if not already activated)
.venv\Scripts\activate  # Windows
# source .venv/bin/activate  # macOS/Linux

# Start the backend server
uvicorn main:app --reload --port 8000
```

Backend will be available at: `http://localhost:8000`
- API Docs: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

#### Terminal 2 - Frontend Server

```bash
cd assist-ui

# Start the React development server
npm start
```

Frontend will open automatically at: `http://localhost:3000`

### Option 2: Using Docker Compose (Recommended)

From the `assist-service` directory:

```bash
docker-compose up
```

This starts:
- FastAPI backend on `http://localhost:8000`
- Qdrant database on `http://localhost:6333`
- PostgreSQL on `localhost:5432` (if configured)

Then start the frontend separately:

```bash
cd assist-ui
npm start
```

---

## 📡 API Endpoints

### Assistant API

**Base URL:** `http://localhost:8000/api/v1/assistant`

#### POST `/ask`

Ask a question to the assistant.

**Request:**
```bash
curl -X POST "http://localhost:8000/api/v1/assistant/ask" \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What is the company policy on remote work?"
  }'
```

**Request Body:**
```json
{
  "question": "string - User's question"
}
```

**Response:**
```json
{
  "answer": "string - Formatted response with markdown"
}
```

**Status Codes:**
- `200 OK` - Successful request
- `400 Bad Request` - Invalid input
- `500 Internal Server Error` - Server error

---

## 📁 Project Structure

```
AIAssist/
│
├── assist-service/                    # Backend - FastAPI Application
│   ├── .env                          # Environment variables (create this)
│   ├── .venv/                        # Python virtual environment
│   ├── docker-compose.yml            # Docker configuration
│   ├── main.py                       # FastAPI app entry point
│   ├── requirements.txt              # Python dependencies
│   │
│   ├── api/
│   │   └── assist_api.py            # API routes
│   │
│   ├── services/
│   │   └── assist_service.py        # Business logic & LLM integration
│   │
│   ├── vector/
│   │   ├── embedding.py             # Embedding generation
│   │   ├── ingest.py                # Document ingestion
│   │   └── qdrant_client.py         # Vector DB client
│   │
│   ├── utils/
│   │   └── chunker.py               # Document chunking utilities
│   │
│   ├── scripts/
│   │   └── data_load.py             # Data loading script
│   │
│   └── docs/
│       └── TechPeopleAI.txt         # Company documentation
│
├── assist-ui/                         # Frontend - React Application
│   ├── package.json                 # Node.js dependencies
│   ├── public/
│   │   └── index.html               # HTML entry point
│   │
│   └── src/
│       ├── App.js                   # Main App component
│       ├── index.js                 # React DOM render
│       │
│       ├── components/
│       │   ├── ChatMessage.js       # Individual message component
│       │   ├── ChatMessage.css      # Markdown styling
│       │   ├── ChatWidget.js        # Chat interface
│       │   └── ChatWidget.css       # Chat styles
│       │
│       ├── config/
│       │   └── uiConfig.js          # UI configuration
│       │
│       ├── constants/
│       │   └── appConstants.js      # App constants
│       │
│       ├── services/
│       │   └── api.js               # API service (HTTP calls)
│       │
│       └── styles/                  # Global styles
│           └── index.css
│
└── README.md                          # This file
```

---

## 🔧 Key Configuration Files

### Backend Configuration

#### `.env` (Backend)
```env
OPENAI_API_KEY=sk-key...
QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=
DATABASE_URL=postgresql://user:password@localhost/aiassist
```

#### `requirements.txt`
Lists all Python dependencies:
- fastapi, uvicorn
- openai
- qdrant-client
- python-dotenv
- pydantic

### Frontend Configuration

#### `package.json`
Lists all Node.js dependencies:
- react, react-dom
- axios
- bootstrap
- react-markdown

#### `.env` (Frontend - Optional)
```.env
REACT_APP_API_URL=http://localhost:8000
```

---

## 🐛 Troubleshooting

### Backend Issues

**Issue: `ModuleNotFoundError: No module named 'fastapi'`**
- Solution: Ensure virtual environment is activated and run `pip install -r requirements.txt`

**Issue: `Connection refused` to Qdrant**
- Solution: Start Qdrant with `docker-compose up -d` or check if it's running on port 6333

**Issue: `OpenAI API key error`**
- Solution: Check `.env` file has valid `OPENAI_API_KEY` set

### Frontend Issues

**Issue: `npm install` fails**
- Solution: Clear npm cache `npm cache clean --force` and try again

**Issue: Port 3000 already in use**
- Solution: Kill the process using port 3000 or specify a different port: `npm start -- --port 3001`

**Issue: Markdown not rendering**
- Solution: Ensure `react-markdown` is installed: `npm install react-markdown`

---

## 📝 Common Tasks

### Load Company Documents

```bash
cd assist-service
python scripts/data_load.py
```

### View API Documentation

After backend is running:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Build Frontend for Production

```bash
cd assist-ui
npm run build
```

The build artifacts will be in the `build/` folder.

---

## 🚢 Deployment

### Production Build

**Backend:**
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

**Frontend:**
```bash
npm run build
npm start  # or serve with nginx/Apache
```

### Using Docker

```bash
docker-compose -f docker-compose.yml up -d
```

---

## 📚 Getting Help

- **API Documentation:** `http://localhost:8000/docs`
- **OpenAI Docs:** https://platform.openai.com/docs
- **Qdrant Docs:** https://qdrant.tech/documentation/
- **React Docs:** https://react.dev
- **FastAPI Docs:** https://fastapi.tiangolo.com

---

## 📄 License

This project is proprietary and confidential.

---

## 👨‍💻 Support

For issues or questions, please contact the development team.

---

**Last Updated:** April 2026  
**Version:** 1.0.0
#   A I - A s s i s t a n t - P y t h o n - R A G - L L M  
 