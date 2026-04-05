from fastapi import APIRouter
from pydantic import BaseModel
from services.assist_service import AssistantService

router = APIRouter(prefix="/api/v1/assistant", tags=["Assistant"])

service = AssistantService()

class QueryRequest(BaseModel):
    question: str

@router.post("/ask")
def ask(req: QueryRequest):
    answer = service.ask(req.question)
    return {"answer": answer}