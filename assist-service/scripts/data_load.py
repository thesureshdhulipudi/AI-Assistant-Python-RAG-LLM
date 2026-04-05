from vector.ingest import ingest_docs

with open("docs/Technical_Docs.txt", "r", encoding="utf-8") as f:
    text = f.read()

ingest_docs(text)

print("✅ Data loaded successfully")