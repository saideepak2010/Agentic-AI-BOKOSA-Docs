---
title: LangGraph Interrupts and HITL
permalink: /Topic-Labs/Agentic-AI/LangGraph/Overview/05-Interrupts-and-HITL/
parent: /Topic-Labs/Agentic-AI/LangGraph/Overview/
---
# LangGraph Interrupts and HITL

## Concepts

Interrupts pause graph execution and wait for external input. Use a Pydantic schema for typed approval where supported.

## Example

```python
from pydantic import BaseModel
from langgraph.types import interrupt

class Decision(BaseModel):
    approved: bool
    note: str | None = None


def approval_node(state):
    decision = interrupt({"question": "Approve?", "action": state["action"]}, response_schema=Decision)
    return {"approved": decision.approved, "note": decision.note}
```

Resume with the same thread ID and `Command(resume=...)`.

## Acceptance checks

- Pause survives process restart with a durable checkpointer.
- Resume requires the original thread.
- Invalid resume input is rejected.
- Side effects happen only after approval.

## References

- [LangGraph interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)
- [LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence)
- [Video search](https://www.youtube.com/watch?v=zoobzteNxzY)
