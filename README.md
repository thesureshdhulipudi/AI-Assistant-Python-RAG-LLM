# 🤖 AIAssist - AI-Powered Company Assistant

A full-stack application that combines a **Python FastAPI backend** with a **React frontend** to provide AI-powered assistance to company employees.

The system leverages:

* Vector Embeddings
* Semantic Search
* Large Language Models (LLMs)
* Retrieval-Augmented Generation (RAG)

---

## 🚀 Features

* 🔍 Semantic search using vector embeddings
* 🤖 AI-powered responses using LLMs
* 📄 Document ingestion and indexing
* 💬 Chat-based user interface
* ⚡ High-performance FastAPI backend
* 🎨 Modern React frontend

---

## 🏗️ Architecture

```
User → React Frontend → FastAPI Backend → Vector DB → LLM → Response
```

### Components

* **Frontend**: React
* **Backend**: FastAPI (Python)
* **Vector Store**: FAISS / ChromaDB
* **LLM**: OpenAI GPT models
* **Embedding Model**: Sentence Transformers

---

## 📂 Project Structure

```
AI-Assistant-Python-RAG-LLM/
│
├── backend/
│   ├── main.py
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── data/
│   └── documents/
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/thesureshdhulipudi/AI-Assistant-Python-RAG-LLM.git
cd AI-Assistant-Python-RAG-LLM
```

---

### 2️⃣ Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
# source venv/bin/activate  # Mac/Linux

pip install -r requirements.txt
```

#### ▶️ Run Backend

```bash
uvicorn main:app --reload
```

Backend runs at:

```
http://localhost:8000
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at:

```
http://localhost:3000
```

---

## 🔑 Environment Variables

Create a `.env` file inside the backend folder:

```env
OPENAI_API_KEY=your_api_key_here
```

---

## 🧠 How It Works

1. Documents are ingested and converted into embeddings
2. Embeddings are stored in a vector database
3. User submits a query
4. Relevant documents are retrieved
5. Context is passed to the LLM
6. LLM generates a response

---

## 📸 Screenshots

> Add application screenshots here

---

## 🛠️ Tech Stack

| Layer     | Technology           |
| --------- | -------------------- |
| Frontend  | React                |
| Backend   | FastAPI              |
| AI/ML     | OpenAI, Transformers |
| Vector DB | FAISS / ChromaDB     |
| Language  | Python, JavaScript   |

---

## ☁️ Deployment (Future Scope)

* Docker containerization
* AWS EC2 / EKS deployment
* CI/CD using GitHub Actions
* Kubernetes orchestration

---

## 📌 Future Enhancements

* Slack / Microsoft Teams integration
* Authentication & role-based access
* Multi-document upload support
* Streaming AI responses
* Advanced analytics dashboard

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Create a Pull Request

---

## 📜 License

This project is licensed under the MIT License.

---

## 🙌 Acknowledgements

* OpenAI
* FastAPI
* React Community

---

## 👨‍💻 Author

**Suresh Dhulipudi**

* GitHub: https://github.com/thesureshdhulipudi
