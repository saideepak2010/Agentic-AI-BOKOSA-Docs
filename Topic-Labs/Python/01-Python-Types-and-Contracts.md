---
title: Python Types and Contracts
permalink: /Topic-Labs/Python/01-Python-Types-and-Contracts/
parent: /Topic-Labs/Python/
---
# Python Types and Contracts

## Concepts

Typing makes interfaces explicit. Use `TypedDict`, Pydantic models and protocols at trust boundaries. Type hints reduce defects but do not validate runtime input.

## Example

```python
from typing import Protocol
from pydantic import BaseModel, Field

class AgentRequest(BaseModel):
    workspace_id: str = Field(min_length=1)
    message: str = Field(min_length=1, max_length=4000)

class ModelAdapter(Protocol):
    def complete(self, prompt: str) -> str: ...

class EchoAdapter:
    def complete(self, prompt: str) -> str:
        return prompt[:100]

payload = AgentRequest(workspace_id="demo", message="Review this")
print(payload.model_dump())
```

## Try it

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install pydantic
.\.venv\Scripts\python.exe types_demo.py
```

## Acceptance checks

- Invalid workspace ID is rejected.
- Message size is bounded.
- Adapter replacement requires no call-site changes.
- Runtime validation occurs at the API boundary.

## References

- [Python typing](https://docs.python.org/3/library/typing.html)
- [Pydantic models](https://docs.pydantic.dev/latest/concepts/models/)
- [Video search](https://www.youtube.com/results?search_query=python+typing+pydantic+tamil+tutorial)
