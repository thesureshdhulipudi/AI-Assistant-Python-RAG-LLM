from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.assist_api import router as assist_router
from vector.ingest import ingest_docs

app = FastAPI()

app.include_router(assist_router)


@app.on_event("startup")
def startup_event():
    text = ""
    with open("docs/TechPeopleAI.txt", "r", encoding="utf-8") as f:
        text = f.read()

    print("📥 Ingesting company documents...")
    print(text)
    ingest_docs(text)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)