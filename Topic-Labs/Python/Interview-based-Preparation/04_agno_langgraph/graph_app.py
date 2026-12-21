from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END

class State(TypedDict):
    question: str
    answer: str

def normalize(state: State):
    return {"question": state["question"].strip()}

def answer(state: State):
    return {"answer": f"You asked: {state['question']}"}

builder = StateGraph(State)
builder.add_node("normalize", normalize)
builder.add_node("answer", answer)
builder.add_edge(START, "normalize")
builder.add_edge("normalize", "answer")
builder.add_edge("answer", END)
graph = builder.compile()

if __name__ == "__main__":
    print(graph.invoke({"question": "  Hello ", "answer": ""}))
