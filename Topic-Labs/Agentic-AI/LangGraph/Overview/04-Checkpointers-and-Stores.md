---
title: LangGraph Checkpointers and Stores
permalink: /Topic-Labs/Agentic-AI/LangGraph/Overview/04-Checkpointers-and-Stores/
parent: /Topic-Labs/Agentic-AI/LangGraph/Overview/
---
# LangGraph Checkpointers and Stores

## Concepts

Checkpointers persist thread state. Stores hold application data across threads. MemorySavers are suitable only for local tests.

## Example

```python
from langgraph.checkpoint.memory import InMemorySaver

checkpointer = InMemorySaver()
config = {"configurable": {"thread_id": "thread-123"}}
```

For production, use PostgreSQL and set a bounded retention policy.

## Acceptance checks

- Restart resumes using the same thread ID.
- Thread IDs are unique and bounded.
- Checkpoints do not expose secrets.
- Old checkpoints are pruned.

## References

- [LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence)
- [LangGraph checkpointers](https://docs.langchain.com/oss/python/langgraph/checkpointers)
- [Video search](https://www.youtube.com/results?search_query=LangGraph+PostgreSQL+checkpointer+tutorial)
