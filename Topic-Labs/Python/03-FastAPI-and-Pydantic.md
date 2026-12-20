---
title: FastAPI and Pydantic
permalink: /Topic-Labs/Python/03-FastAPI-and-Pydantic/
parent: /Topic-Labs/Python/
---
# FastAPI and Pydantic

## Concepts

FastAPI validates HTTP input, generates OpenAPI and supports dependency injection. Pydantic validates model fields and nested objects.

## Example

```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="Topic Lab")

class Workspace(BaseModel):
    name: str = Field(min_length=2, max_length=80)

workspaces: dict[str, Workspace] = {}

@app.post("/workspaces/{workspace_id}", status_code=201)
def create_workspace(workspace_id: str, payload: Workspace):
    if workspace_id in workspaces:
        raise HTTPException(409, "Workspace already exists")
    workspaces[workspace_id] = payload
    return {"workspace_id": workspace_id, **payload.model_dump()}
```

## Try it

```powershell
pip install fastapi uvicorn
uvicorn main:app --reload
```

Open `/docs` and send valid/invalid names.

## Acceptance checks

- Valid payload succeeds.
- Short name returns 422.
- Duplicate ID returns 409.
- API does not expose an authentication bypass.

## References

- [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/)
- [Pydantic validation](https://docs.pydantic.dev/latest/)
- [Video search](https://www.youtube.com/watch?v=DRPpaFNpS-8)
