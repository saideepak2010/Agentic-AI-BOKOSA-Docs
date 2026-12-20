---
title: LangGraph State and Schemas
permalink: /Topic-Labs/Agentic-AI/LangGraph/Overview/01-State-and-Schemas/
parent: /Topic-Labs/Agentic-AI/LangGraph/Overview/
---
# LangGraph State and Schemas

## Concepts

State is a typed shared contract. Keep business fields explicit and avoid arbitrary nested untrusted objects.

## Example

```python
from typing import TypedDict, Literal

class State(TypedDict):
    workspace_id: str
    question: str
    answer: str
    status: Literal["draft", "needs_review", "complete"]
```

## Try it

Create one node that sets `status="draft"` and another that completes or rejects it. Reject unknown status values at the boundary.

## References

- [LangGraph graph API](https://docs.langchain.com/oss/python/langgraph/graph-api)
- [LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview)
- [Video search](https://www.youtube.com/results?search_query=LangGraph+state+TypedDict+tutorial)
