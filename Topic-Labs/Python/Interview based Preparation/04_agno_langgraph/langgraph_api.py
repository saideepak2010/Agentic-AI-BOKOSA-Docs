from fastapi import FastAPI
from pydantic import BaseModel
from graph_app import graph

app = FastAPI()
class Prompt(BaseModel):
    question: str

@app.post("/ask")
async def ask(data: Prompt):
    result = await graph.ainvoke({"question": data.question, "answer": ""})
    return {"answer": result["answer"]}
