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
