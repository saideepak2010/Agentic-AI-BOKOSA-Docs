# 05 Fastapi

## Big picture in simple English

FastAPI turns Python functions into HTTP endpoints. Pydantic validates request bodies, Depends supplies shared services, and APIRouter organizes modules. Async routes must not block the event loop.

## Lesson 1: FastAPI first route

**What is it?** FastAPI first route is part of this module. FastAPI turns Python functions into HTTP endpoints. Pydantic validates request bodies, Depends supplies shared services, and APIRouter organizes modules. Async routes must not block the event loop.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from fastapi import FastAPI, HTTPException
app=FastAPI()
@app.get("/items/{item_id}")
def read(item_id:int):
    if item_id<1:raise HTTPException(404,"not found")
    return {"id":item_id}
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to fastapi first route.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 2: Path and query parameters

**What is it?** Path and query parameters is part of this module. FastAPI turns Python functions into HTTP endpoints. Pydantic validates request bodies, Depends supplies shared services, and APIRouter organizes modules. Async routes must not block the event loop.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from fastapi import FastAPI, HTTPException
app=FastAPI()
@app.get("/items/{item_id}")
def read(item_id:int):
    if item_id<1:raise HTTPException(404,"not found")
    return {"id":item_id}
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to path and query parameters.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 3: Pydantic request models

**What is it?** Pydantic request models is part of this module. FastAPI turns Python functions into HTTP endpoints. Pydantic validates request bodies, Depends supplies shared services, and APIRouter organizes modules. Async routes must not block the event loop.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from pydantic import BaseModel, Field
class Item(BaseModel):
    name: str = Field(min_length=1)
    price: float = Field(ge=0)
print(Item(name="Book",price=12).model_dump())
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to pydantic request models.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 4: Response models

**What is it?** Response models is part of this module. FastAPI turns Python functions into HTTP endpoints. Pydantic validates request bodies, Depends supplies shared services, and APIRouter organizes modules. Async routes must not block the event loop.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from fastapi import FastAPI, HTTPException
app=FastAPI()
@app.get("/items/{item_id}")
def read(item_id:int):
    if item_id<1:raise HTTPException(404,"not found")
    return {"id":item_id}
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to response models.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 5: Depends injection

**What is it?** Depends injection is part of this module. FastAPI turns Python functions into HTTP endpoints. Pydantic validates request bodies, Depends supplies shared services, and APIRouter organizes modules. Async routes must not block the event loop.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from fastapi import FastAPI, HTTPException
app=FastAPI()
@app.get("/items/{item_id}")
def read(item_id:int):
    if item_id<1:raise HTTPException(404,"not found")
    return {"id":item_id}
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to depends injection.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 6: HTTPException

**What is it?** HTTPException is part of this module. FastAPI turns Python functions into HTTP endpoints. Pydantic validates request bodies, Depends supplies shared services, and APIRouter organizes modules. Async routes must not block the event loop.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from fastapi import FastAPI, HTTPException
app=FastAPI()
@app.get("/items/{item_id}")
def read(item_id:int):
    if item_id<1:raise HTTPException(404,"not found")
    return {"id":item_id}
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to httpexception.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 7: APIRouter modular apps

**What is it?** APIRouter modular apps is part of this module. FastAPI turns Python functions into HTTP endpoints. Pydantic validates request bodies, Depends supplies shared services, and APIRouter organizes modules. Async routes must not block the event loop.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from fastapi import FastAPI, APIRouter
r=APIRouter(prefix="/v1")
@r.get("/ping")
def ping(): return {"pong":True}
app=FastAPI();app.include_router(r)
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to apirouter modular apps.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 8: Lifespan startup shutdown

**What is it?** Lifespan startup shutdown is part of this module. FastAPI turns Python functions into HTTP endpoints. Pydantic validates request bodies, Depends supplies shared services, and APIRouter organizes modules. Async routes must not block the event loop.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from fastapi import FastAPI, HTTPException
app=FastAPI()
@app.get("/items/{item_id}")
def read(item_id:int):
    if item_id<1:raise HTTPException(404,"not found")
    return {"id":item_id}
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to lifespan startup shutdown.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 9: TestClient

**What is it?** TestClient is part of this module. FastAPI turns Python functions into HTTP endpoints. Pydantic validates request bodies, Depends supplies shared services, and APIRouter organizes modules. Async routes must not block the event loop.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
app=FastAPI()
@app.get("/")
def root():return {"ok":True}
assert TestClient(app).get("/").json()=={"ok":True}
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to testclient.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 10: Async endpoints and production

**What is it?** Async endpoints and production is part of this module. FastAPI turns Python functions into HTTP endpoints. Pydantic validates request bodies, Depends supplies shared services, and APIRouter organizes modules. Async routes must not block the event loop.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
import asyncio
async def work(n):
    await asyncio.sleep(0.01)
    return n*n
async def main():
    print(await asyncio.gather(work(2),work(3)))
asyncio.run(main())
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to async endpoints and production.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Official documentation and recent guidance

- Python: https://docs.python.org/3/tutorial/
- FastAPI modular apps: https://fastapi.tiangolo.com/tutorial/bigger-applications/
- FastAPI dependencies: https://fastapi.tiangolo.com/tutorial/dependencies/
- Agno AgentOS: https://docs.agno.com/agent-os/overview
- Agno teams: https://docs.agno.com/agent-os/studio/teams.md
- LangGraph Graph API: https://docs.langchain.com/oss/python/langgraph/graph-api
- LangGraph persistence: https://docs.langchain.com/oss/python/langgraph/persistence
- LangGraph interrupts: https://docs.langchain.com/oss/python/langgraph/interrupts
- LangGraph streaming: https://docs.langchain.com/oss/python/langgraph/streaming

Framework APIs can change. The examples target current documented patterns, but framework-specific examples require matching installed versions. In-memory examples are learning demos, not production deployments.
