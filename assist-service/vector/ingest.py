from qdrant_client import models

from utils.chunker import chunk_text
from vector.embedding import get_embeddings
from vector.qdrant_client import client

def ingest_docs(text: str):
    chunks = chunk_text(text)
    vectors = get_embeddings(chunks)
    ensure_collection()
    client.upsert(
        collection_name="company_docs",
        points=[
            {
                "id": i,
                "vector": vectors[i],
                "payload": {"text": chunks[i]}
            }
            for i in range(len(chunks))
        ]
    )

def ensure_collection():
    if "company_docs" not in [c.name for c in client.get_collections().collections]:
        client.recreate_collection(
            collection_name="company_docs",
            vectors_config=models.VectorParams(
                size=1536,  # or your embedding dim
                distance=models.Distance.COSINE
            )
        )