---
title: LangGraph Conditional Edges
permalink: /Topic-Labs/Agentic-AI/LangGraph/Workflows/03-Conditional-Edges/
parent: /Topic-Labs/Agentic-AI/LangGraph/Workflows/
---
# LangGraph Conditional Edges

## Learning objective

Route workflow execution deterministically with bounded state and server-side authorization.

## Concepts

Conditional edges decide the next node. Routes must validate state and avoid dynamic routing to unauthorized tool or database nodes.

## Example

```python
from typing import Literal
from langgraph.graph import StateGraph, START, END

class State(dict):
    pass


def route(state: State) -> Literal["retrieve", "respond"]:
    if not state.get("authorized_query"):
        return "respond"
    return "retrieve"


def retrieve(state: State):
    return {"context": ["authorized passage"]}


def respond(state: State):
    return {"answer": "Insufficient authorization or evidence"}

builder = StateGraph(State)
builder.add_node("retrieve", retrieve)
builder.add_node("respond", respond)
builder.add_edge(START, "retrieve")
builder.add_conditional_edges("retrieve", route, ["retrieve", "respond"])
builder.add_edge("respond", END)
```

## Acceptance checks

- Unauthorized state cannot route to a write or retrieval node.
- Looping routes have a maximum depth.
- Routing decisions are traceable.
- State/retry values are bounded.

## References

- [LangGraph graph API](https://docs.langchain.com/oss/python/langgraph/graph-api)
- [LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence)
