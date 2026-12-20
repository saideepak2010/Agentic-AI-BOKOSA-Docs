---
title: LangGraph Nodes and Edges
permalink: /Topic-Labs/Agentic-AI/LangGraph/Overview/02-Nodes-and-Edges/
parent: /Topic-Labs/Agentic-AI/LangGraph/Overview/
---
# LangGraph Nodes and Edges

## Concepts

Nodes transform state; edges determine execution flow. Conditional edges encode deterministic policy, while model output supplies data rather than authorization.

## Example

```python
from langgraph.graph import StateGraph, START, END

def normalize(state):
    return {"question": state["question"].strip()}

def route(state):
    return END if not state["question"] else "answer"

def answer(state):
    return {"answer": "Demo answer"}

builder = StateGraph(dict)
builder.add_node("normalize", normalize)
builder.add_node("answer", answer)
builder.add_edge(START, "normalize")
builder.add_conditional_edges("normalize", route)
builder.add_edge("answer", END)
graph = builder.compile()
```

## Acceptance checks

- Empty input stops before model use.
- Branches are tested.
- Authorization is checked outside model routing.

## References

- [LangGraph graph API](https://docs.langchain.com/oss/python/langgraph/graph-api)
- [Video search](https://www.youtube.com/results?search_query=LangGraph+nodes+conditional+edges+tutorial)
