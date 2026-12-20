---
title: LangGraph Reducers and Subgraphs
permalink: /Topic-Labs/Agentic-AI/LangGraph/Overview/03-Reducers-and-Subgraphs/
parent: /Topic-Labs/Agentic-AI/LangGraph/Overview/
---
# LangGraph Reducers and Subgraphs

## Concepts

Reducers define how parallel updates merge. Subgraphs isolate reusable policy, while parent graphs control overall routing.

## Example

```python
from typing import Annotated, TypedDict
import operator

class State(TypedDict):
    evidence: Annotated[list[str], operator.add]
```

Two parallel nodes may append evidence using this reducer. Test duplicate evidence and conflicting facts.

## Acceptance checks

- Parallel updates are not overwritten.
- Subgraph state contracts are explicit.
- Shared cross-thread facts use a Store if needed.
- Private subgraph state cannot cross workspace ACLs.

## References

- [LangGraph graph API](https://docs.langchain.com/oss/python/langgraph/graph-api)
- [LangGraph subgraphs](https://docs.langchain.com/oss/python/langgraph/graph-api#subgraphs)
- [Video search](https://www.youtube.com/results?search_query=LangGraph+reducers+subgraphs+tutorial)
