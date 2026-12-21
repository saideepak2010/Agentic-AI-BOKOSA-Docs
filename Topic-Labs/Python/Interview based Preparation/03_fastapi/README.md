# FastAPI Essential Patterns

Install: `python -m pip install "fastapi[standard]" pytest httpx`
Run: `uvicorn app:app --reload` then open `/docs`.

## Working API: `app.py`

```python
from contextlib import asynccontextmanager
from typing import Annotated
from fastapi import FastAPI, Depends, HTTPException, Header, BackgroundTasks
from pydantic import BaseModel, Field

items: dict[int, dict] = {}
next_id = 1

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("startup")
    yield
    print("shutdown")

app = FastAPI(lifespan=lifespan)

class ItemIn(BaseModel):
    name: str = Field(min_length=1)
    price: float = Field(ge=0)

class ItemOut(ItemIn):
    id: int

def require_key(x_api_key: Annotated[str | None, Header()] = None):
    if x_api_key != "demo-key":
        raise HTTPException(401, "Invalid API key")
    return x_api_key

@app.get("/health")
def health(): return {"status": "ok"}

@app.post("/items", response_model=ItemOut, status_code=201)
def create_item(data: ItemIn, _: Annotated[str, Depends(require_key)]):
    global next_id
    result = {"id": next_id, **data.model_dump()}
    items[next_id] = result
    next_id += 1
    return result

@app.get("/items/{item_id}", response_model=ItemOut)
def get_item(item_id: int):
    if item_id not in items: raise HTTPException(404, "Not found")
    return items[item_id]

@app.get("/items")
def list_items(skip: int = 0, limit: int = 10):
    return list(items.values())[skip:skip + min(limit, 100)]

@app.delete("/items/{item_id}")
def delete_item(item_id: int, _: Annotated[str, Depends(require_key)]):
    if items.pop(item_id, None) is None: raise HTTPException(404, "Not found")
    return {"deleted": item_id}
```

## Test: `test_app.py`

```python
from fastapi.testclient import TestClient
from app import app

def test_lifecycle():
    with TestClient(app) as client:
        assert client.get("/health").json() == {"status": "ok"}
        created = client.post("/items", headers={"x-api-key":"demo-key"}, json={"name":"book","price":12})
        assert created.status_code == 201
        item_id = created.json()["id"]
        assert client.get(f"/items/{item_id}").json()["name"] == "book"
        assert client.post("/items", json={"name":"bad","price":-1}).status_code == 422
```

## Key APIs and practical use

- `FastAPI()`: ASGI application object.
- `@app.get/post/put/patch/delete`: HTTP routes.
- `BaseModel` and `Field`: request/response validation.
- `Depends`: injection for auth, DB sessions, shared services.
- `HTTPException`: explicit client-facing error status.
- `Header`, `Query`, `Path`, `Cookie`: request parameter sources.
- `response_model`: response validation and filtering.
- `lifespan`: initialize and release resources.
- `BackgroundTasks`: short in-process post-response tasks; use a durable queue for reliable jobs.
- `TestClient`: test requests without running an external server.
- `APIRouter`: split large APIs by domain.
- `WebSocket`: bidirectional client communication.
- `StreamingResponse`: incremental response streaming.

## Production review

Do not use the in-memory dict above for multi-worker production. Add a database, migrations, scoped authorization, request IDs, rate limits, metrics, error mapping, health/readiness checks, and tests. Never hard-code production secrets.

Sources: https://fastapi.tiangolo.com/tutorial/first-steps/ ; https://fastapi.tiangolo.com/tutorial/dependencies/ ; https://fastapi.tiangolo.com/advanced/testing-lifespan/
