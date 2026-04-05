from vector.embedding import get_embeddings
from vector.qdrant_client import client
from openai import OpenAI
import os

openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

class AssistantService:

    def search(self, query: str):
        query_vector = get_embeddings([query])[0]

        results = client.query_points(
            collection_name="company_docs",
            query=query_vector,
            limit=3,
            with_payload=["text"]
        )

        return [pt.payload["text"] for pt in results.points]

    def ask(self, question: str):
        context = "\n".join(self.search(question))

        prompt = f"""
        You are a helpful company assistant.

        Use the below company documents to answer.

        Context:
        {context}

        Question:
        {question}

        Answer clearly and professionally.
        """

        response = openai_client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}]
        )

        return response.choices[0].message.content