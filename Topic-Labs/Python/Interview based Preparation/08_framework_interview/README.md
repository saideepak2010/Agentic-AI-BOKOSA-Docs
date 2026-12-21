# FastAPI, Agno and LangGraph Interview Questions with Differentiation

100 targeted Q&A (10 topics × 10 angles). Examples are runnable where dependencies are installed; commented snippets are architectural examples.

## Comparison at a glance

| Dimension | FastAPI | Agno | LangGraph |
|---|---|---|---|
| Main role | HTTP API framework | Agent/team/workflow framework and serving runtime | Stateful graph orchestration |
| Primary abstraction | Route, dependency, model | Agent, Team, Workflow, AgentOS | State, node, edge, checkpointer |
| Serving | Native | AgentOS uses FastAPI | Commonly custom FastAPI wrapper or deployment runtime |


## Round: Core Behavior

### Q001. [FastAPI] Why use response_model? Discuss core behavior.

**Answer:** It validates and filters serialized responses, reducing accidental field exposure. For **core behavior**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from pydantic import BaseModel
class Public(BaseModel): name: str
print(Public(name="A").model_dump())
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q002. [FastAPI] How does Depends help? Discuss core behavior.

**Answer:** It injects reusable dependencies, such as authentication and DB sessions. For **core behavior**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import Depends
def current_user(): return "demo"
# route parameter: user: str = Depends(current_user)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q003. [FastAPI] How do you handle 404? Discuss core behavior.

**Answer:** Raise HTTPException with a 404 status code. For **core behavior**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import HTTPException
# raise HTTPException(status_code=404, detail="Missing")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q004. [FastAPI] Why use lifespan? Discuss core behavior.

**Answer:** Initialize and clean up shared resources at app startup and shutdown. For **core behavior**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from contextlib import asynccontextmanager
@asynccontextmanager
async def lifespan(app):
    print("start"); yield; print("stop")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q005. [FastAPI] How do you test routes? Discuss core behavior.

**Answer:** Use TestClient and override dependencies where appropriate. For **core behavior**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
app=FastAPI()
@app.get("/")
def root(): return {"ok":True}
assert TestClient(app).get("/").status_code==200
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q006. [Agno] What does AgentOS add? Discuss core behavior.

**Answer:** It exposes registered agents, teams, and workflows through a FastAPI runtime with operational features. For **core behavior**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from agno.agent import Agent
from agno.os import AgentOS
# os = AgentOS(agents=[Agent(name="Helper")])
# app = os.get_app()
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q007. [LangGraph] Why compile a StateGraph? Discuss core behavior.

**Answer:** Compilation validates structure and produces an executable graph. For **core behavior**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict): x:int
g=StateGraph(S);g.add_node("double",lambda s:{"x":s["x"]*2});g.add_edge(START,"double");g.add_edge("double",END);print(g.compile().invoke({"x":3}))
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q008. [LangGraph] What are state reducers? Discuss core behavior.

**Answer:** They define how updates combine rather than overwrite a state key. For **core behavior**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
import operator
from typing import Annotated
from typing_extensions import TypedDict
class S(TypedDict): events: Annotated[list[str],operator.add]
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q009. [Comparison] When choose Agno vs LangGraph? Discuss core behavior.

**Answer:** Choose Agno for agent/team/workflow development and AgentOS serving; choose LangGraph when explicit state and graph transitions are central. For **core behavior**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
choice={"rapid_agent_service":"Agno", "explicit_graph_control":"LangGraph"}
print(choice)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q010. [Comparison] Can both sit behind FastAPI? Discuss core behavior.

**Answer:** Yes. AgentOS is FastAPI-based; a compiled LangGraph graph can be called inside a FastAPI endpoint. For **core behavior**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
app=FastAPI()
@app.get("/health")
def health():return {"ok":True}
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

## Round: Architecture Trade-Off

### Q011. [FastAPI] Why use response_model? Discuss architecture trade-off.

**Answer:** It validates and filters serialized responses, reducing accidental field exposure. For **architecture trade-off**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from pydantic import BaseModel
class Public(BaseModel): name: str
print(Public(name="A").model_dump())
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q012. [FastAPI] How does Depends help? Discuss architecture trade-off.

**Answer:** It injects reusable dependencies, such as authentication and DB sessions. For **architecture trade-off**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import Depends
def current_user(): return "demo"
# route parameter: user: str = Depends(current_user)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q013. [FastAPI] How do you handle 404? Discuss architecture trade-off.

**Answer:** Raise HTTPException with a 404 status code. For **architecture trade-off**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import HTTPException
# raise HTTPException(status_code=404, detail="Missing")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q014. [FastAPI] Why use lifespan? Discuss architecture trade-off.

**Answer:** Initialize and clean up shared resources at app startup and shutdown. For **architecture trade-off**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from contextlib import asynccontextmanager
@asynccontextmanager
async def lifespan(app):
    print("start"); yield; print("stop")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q015. [FastAPI] How do you test routes? Discuss architecture trade-off.

**Answer:** Use TestClient and override dependencies where appropriate. For **architecture trade-off**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
app=FastAPI()
@app.get("/")
def root(): return {"ok":True}
assert TestClient(app).get("/").status_code==200
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q016. [Agno] What does AgentOS add? Discuss architecture trade-off.

**Answer:** It exposes registered agents, teams, and workflows through a FastAPI runtime with operational features. For **architecture trade-off**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from agno.agent import Agent
from agno.os import AgentOS
# os = AgentOS(agents=[Agent(name="Helper")])
# app = os.get_app()
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q017. [LangGraph] Why compile a StateGraph? Discuss architecture trade-off.

**Answer:** Compilation validates structure and produces an executable graph. For **architecture trade-off**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict): x:int
g=StateGraph(S);g.add_node("double",lambda s:{"x":s["x"]*2});g.add_edge(START,"double");g.add_edge("double",END);print(g.compile().invoke({"x":3}))
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q018. [LangGraph] What are state reducers? Discuss architecture trade-off.

**Answer:** They define how updates combine rather than overwrite a state key. For **architecture trade-off**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
import operator
from typing import Annotated
from typing_extensions import TypedDict
class S(TypedDict): events: Annotated[list[str],operator.add]
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q019. [Comparison] When choose Agno vs LangGraph? Discuss architecture trade-off.

**Answer:** Choose Agno for agent/team/workflow development and AgentOS serving; choose LangGraph when explicit state and graph transitions are central. For **architecture trade-off**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
choice={"rapid_agent_service":"Agno", "explicit_graph_control":"LangGraph"}
print(choice)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q020. [Comparison] Can both sit behind FastAPI? Discuss architecture trade-off.

**Answer:** Yes. AgentOS is FastAPI-based; a compiled LangGraph graph can be called inside a FastAPI endpoint. For **architecture trade-off**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
app=FastAPI()
@app.get("/health")
def health():return {"ok":True}
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

## Round: Error Handling

### Q021. [FastAPI] Why use response_model? Discuss error handling.

**Answer:** It validates and filters serialized responses, reducing accidental field exposure. For **error handling**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from pydantic import BaseModel
class Public(BaseModel): name: str
print(Public(name="A").model_dump())
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q022. [FastAPI] How does Depends help? Discuss error handling.

**Answer:** It injects reusable dependencies, such as authentication and DB sessions. For **error handling**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import Depends
def current_user(): return "demo"
# route parameter: user: str = Depends(current_user)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q023. [FastAPI] How do you handle 404? Discuss error handling.

**Answer:** Raise HTTPException with a 404 status code. For **error handling**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import HTTPException
# raise HTTPException(status_code=404, detail="Missing")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q024. [FastAPI] Why use lifespan? Discuss error handling.

**Answer:** Initialize and clean up shared resources at app startup and shutdown. For **error handling**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from contextlib import asynccontextmanager
@asynccontextmanager
async def lifespan(app):
    print("start"); yield; print("stop")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q025. [FastAPI] How do you test routes? Discuss error handling.

**Answer:** Use TestClient and override dependencies where appropriate. For **error handling**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
app=FastAPI()
@app.get("/")
def root(): return {"ok":True}
assert TestClient(app).get("/").status_code==200
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q026. [Agno] What does AgentOS add? Discuss error handling.

**Answer:** It exposes registered agents, teams, and workflows through a FastAPI runtime with operational features. For **error handling**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from agno.agent import Agent
from agno.os import AgentOS
# os = AgentOS(agents=[Agent(name="Helper")])
# app = os.get_app()
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q027. [LangGraph] Why compile a StateGraph? Discuss error handling.

**Answer:** Compilation validates structure and produces an executable graph. For **error handling**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict): x:int
g=StateGraph(S);g.add_node("double",lambda s:{"x":s["x"]*2});g.add_edge(START,"double");g.add_edge("double",END);print(g.compile().invoke({"x":3}))
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q028. [LangGraph] What are state reducers? Discuss error handling.

**Answer:** They define how updates combine rather than overwrite a state key. For **error handling**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
import operator
from typing import Annotated
from typing_extensions import TypedDict
class S(TypedDict): events: Annotated[list[str],operator.add]
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q029. [Comparison] When choose Agno vs LangGraph? Discuss error handling.

**Answer:** Choose Agno for agent/team/workflow development and AgentOS serving; choose LangGraph when explicit state and graph transitions are central. For **error handling**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
choice={"rapid_agent_service":"Agno", "explicit_graph_control":"LangGraph"}
print(choice)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q030. [Comparison] Can both sit behind FastAPI? Discuss error handling.

**Answer:** Yes. AgentOS is FastAPI-based; a compiled LangGraph graph can be called inside a FastAPI endpoint. For **error handling**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
app=FastAPI()
@app.get("/health")
def health():return {"ok":True}
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

## Round: Testing Strategy

### Q031. [FastAPI] Why use response_model? Discuss testing strategy.

**Answer:** It validates and filters serialized responses, reducing accidental field exposure. For **testing strategy**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from pydantic import BaseModel
class Public(BaseModel): name: str
print(Public(name="A").model_dump())
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q032. [FastAPI] How does Depends help? Discuss testing strategy.

**Answer:** It injects reusable dependencies, such as authentication and DB sessions. For **testing strategy**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import Depends
def current_user(): return "demo"
# route parameter: user: str = Depends(current_user)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q033. [FastAPI] How do you handle 404? Discuss testing strategy.

**Answer:** Raise HTTPException with a 404 status code. For **testing strategy**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import HTTPException
# raise HTTPException(status_code=404, detail="Missing")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q034. [FastAPI] Why use lifespan? Discuss testing strategy.

**Answer:** Initialize and clean up shared resources at app startup and shutdown. For **testing strategy**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from contextlib import asynccontextmanager
@asynccontextmanager
async def lifespan(app):
    print("start"); yield; print("stop")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q035. [FastAPI] How do you test routes? Discuss testing strategy.

**Answer:** Use TestClient and override dependencies where appropriate. For **testing strategy**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
app=FastAPI()
@app.get("/")
def root(): return {"ok":True}
assert TestClient(app).get("/").status_code==200
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q036. [Agno] What does AgentOS add? Discuss testing strategy.

**Answer:** It exposes registered agents, teams, and workflows through a FastAPI runtime with operational features. For **testing strategy**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from agno.agent import Agent
from agno.os import AgentOS
# os = AgentOS(agents=[Agent(name="Helper")])
# app = os.get_app()
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q037. [LangGraph] Why compile a StateGraph? Discuss testing strategy.

**Answer:** Compilation validates structure and produces an executable graph. For **testing strategy**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict): x:int
g=StateGraph(S);g.add_node("double",lambda s:{"x":s["x"]*2});g.add_edge(START,"double");g.add_edge("double",END);print(g.compile().invoke({"x":3}))
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q038. [LangGraph] What are state reducers? Discuss testing strategy.

**Answer:** They define how updates combine rather than overwrite a state key. For **testing strategy**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
import operator
from typing import Annotated
from typing_extensions import TypedDict
class S(TypedDict): events: Annotated[list[str],operator.add]
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q039. [Comparison] When choose Agno vs LangGraph? Discuss testing strategy.

**Answer:** Choose Agno for agent/team/workflow development and AgentOS serving; choose LangGraph when explicit state and graph transitions are central. For **testing strategy**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
choice={"rapid_agent_service":"Agno", "explicit_graph_control":"LangGraph"}
print(choice)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q040. [Comparison] Can both sit behind FastAPI? Discuss testing strategy.

**Answer:** Yes. AgentOS is FastAPI-based; a compiled LangGraph graph can be called inside a FastAPI endpoint. For **testing strategy**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
app=FastAPI()
@app.get("/health")
def health():return {"ok":True}
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

## Round: Security Implications

### Q041. [FastAPI] Why use response_model? Discuss security implications.

**Answer:** It validates and filters serialized responses, reducing accidental field exposure. For **security implications**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from pydantic import BaseModel
class Public(BaseModel): name: str
print(Public(name="A").model_dump())
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q042. [FastAPI] How does Depends help? Discuss security implications.

**Answer:** It injects reusable dependencies, such as authentication and DB sessions. For **security implications**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import Depends
def current_user(): return "demo"
# route parameter: user: str = Depends(current_user)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q043. [FastAPI] How do you handle 404? Discuss security implications.

**Answer:** Raise HTTPException with a 404 status code. For **security implications**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import HTTPException
# raise HTTPException(status_code=404, detail="Missing")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q044. [FastAPI] Why use lifespan? Discuss security implications.

**Answer:** Initialize and clean up shared resources at app startup and shutdown. For **security implications**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from contextlib import asynccontextmanager
@asynccontextmanager
async def lifespan(app):
    print("start"); yield; print("stop")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q045. [FastAPI] How do you test routes? Discuss security implications.

**Answer:** Use TestClient and override dependencies where appropriate. For **security implications**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
app=FastAPI()
@app.get("/")
def root(): return {"ok":True}
assert TestClient(app).get("/").status_code==200
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q046. [Agno] What does AgentOS add? Discuss security implications.

**Answer:** It exposes registered agents, teams, and workflows through a FastAPI runtime with operational features. For **security implications**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from agno.agent import Agent
from agno.os import AgentOS
# os = AgentOS(agents=[Agent(name="Helper")])
# app = os.get_app()
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q047. [LangGraph] Why compile a StateGraph? Discuss security implications.

**Answer:** Compilation validates structure and produces an executable graph. For **security implications**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict): x:int
g=StateGraph(S);g.add_node("double",lambda s:{"x":s["x"]*2});g.add_edge(START,"double");g.add_edge("double",END);print(g.compile().invoke({"x":3}))
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q048. [LangGraph] What are state reducers? Discuss security implications.

**Answer:** They define how updates combine rather than overwrite a state key. For **security implications**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
import operator
from typing import Annotated
from typing_extensions import TypedDict
class S(TypedDict): events: Annotated[list[str],operator.add]
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q049. [Comparison] When choose Agno vs LangGraph? Discuss security implications.

**Answer:** Choose Agno for agent/team/workflow development and AgentOS serving; choose LangGraph when explicit state and graph transitions are central. For **security implications**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
choice={"rapid_agent_service":"Agno", "explicit_graph_control":"LangGraph"}
print(choice)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q050. [Comparison] Can both sit behind FastAPI? Discuss security implications.

**Answer:** Yes. AgentOS is FastAPI-based; a compiled LangGraph graph can be called inside a FastAPI endpoint. For **security implications**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
app=FastAPI()
@app.get("/health")
def health():return {"ok":True}
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

## Round: Performance Considerations

### Q051. [FastAPI] Why use response_model? Discuss performance considerations.

**Answer:** It validates and filters serialized responses, reducing accidental field exposure. For **performance considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from pydantic import BaseModel
class Public(BaseModel): name: str
print(Public(name="A").model_dump())
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q052. [FastAPI] How does Depends help? Discuss performance considerations.

**Answer:** It injects reusable dependencies, such as authentication and DB sessions. For **performance considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import Depends
def current_user(): return "demo"
# route parameter: user: str = Depends(current_user)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q053. [FastAPI] How do you handle 404? Discuss performance considerations.

**Answer:** Raise HTTPException with a 404 status code. For **performance considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import HTTPException
# raise HTTPException(status_code=404, detail="Missing")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q054. [FastAPI] Why use lifespan? Discuss performance considerations.

**Answer:** Initialize and clean up shared resources at app startup and shutdown. For **performance considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from contextlib import asynccontextmanager
@asynccontextmanager
async def lifespan(app):
    print("start"); yield; print("stop")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q055. [FastAPI] How do you test routes? Discuss performance considerations.

**Answer:** Use TestClient and override dependencies where appropriate. For **performance considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
app=FastAPI()
@app.get("/")
def root(): return {"ok":True}
assert TestClient(app).get("/").status_code==200
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q056. [Agno] What does AgentOS add? Discuss performance considerations.

**Answer:** It exposes registered agents, teams, and workflows through a FastAPI runtime with operational features. For **performance considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from agno.agent import Agent
from agno.os import AgentOS
# os = AgentOS(agents=[Agent(name="Helper")])
# app = os.get_app()
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q057. [LangGraph] Why compile a StateGraph? Discuss performance considerations.

**Answer:** Compilation validates structure and produces an executable graph. For **performance considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict): x:int
g=StateGraph(S);g.add_node("double",lambda s:{"x":s["x"]*2});g.add_edge(START,"double");g.add_edge("double",END);print(g.compile().invoke({"x":3}))
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q058. [LangGraph] What are state reducers? Discuss performance considerations.

**Answer:** They define how updates combine rather than overwrite a state key. For **performance considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
import operator
from typing import Annotated
from typing_extensions import TypedDict
class S(TypedDict): events: Annotated[list[str],operator.add]
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q059. [Comparison] When choose Agno vs LangGraph? Discuss performance considerations.

**Answer:** Choose Agno for agent/team/workflow development and AgentOS serving; choose LangGraph when explicit state and graph transitions are central. For **performance considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
choice={"rapid_agent_service":"Agno", "explicit_graph_control":"LangGraph"}
print(choice)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q060. [Comparison] Can both sit behind FastAPI? Discuss performance considerations.

**Answer:** Yes. AgentOS is FastAPI-based; a compiled LangGraph graph can be called inside a FastAPI endpoint. For **performance considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
app=FastAPI()
@app.get("/health")
def health():return {"ok":True}
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

## Round: Deployment Considerations

### Q061. [FastAPI] Why use response_model? Discuss deployment considerations.

**Answer:** It validates and filters serialized responses, reducing accidental field exposure. For **deployment considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from pydantic import BaseModel
class Public(BaseModel): name: str
print(Public(name="A").model_dump())
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q062. [FastAPI] How does Depends help? Discuss deployment considerations.

**Answer:** It injects reusable dependencies, such as authentication and DB sessions. For **deployment considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import Depends
def current_user(): return "demo"
# route parameter: user: str = Depends(current_user)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q063. [FastAPI] How do you handle 404? Discuss deployment considerations.

**Answer:** Raise HTTPException with a 404 status code. For **deployment considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import HTTPException
# raise HTTPException(status_code=404, detail="Missing")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q064. [FastAPI] Why use lifespan? Discuss deployment considerations.

**Answer:** Initialize and clean up shared resources at app startup and shutdown. For **deployment considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from contextlib import asynccontextmanager
@asynccontextmanager
async def lifespan(app):
    print("start"); yield; print("stop")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q065. [FastAPI] How do you test routes? Discuss deployment considerations.

**Answer:** Use TestClient and override dependencies where appropriate. For **deployment considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
app=FastAPI()
@app.get("/")
def root(): return {"ok":True}
assert TestClient(app).get("/").status_code==200
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q066. [Agno] What does AgentOS add? Discuss deployment considerations.

**Answer:** It exposes registered agents, teams, and workflows through a FastAPI runtime with operational features. For **deployment considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from agno.agent import Agent
from agno.os import AgentOS
# os = AgentOS(agents=[Agent(name="Helper")])
# app = os.get_app()
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q067. [LangGraph] Why compile a StateGraph? Discuss deployment considerations.

**Answer:** Compilation validates structure and produces an executable graph. For **deployment considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict): x:int
g=StateGraph(S);g.add_node("double",lambda s:{"x":s["x"]*2});g.add_edge(START,"double");g.add_edge("double",END);print(g.compile().invoke({"x":3}))
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q068. [LangGraph] What are state reducers? Discuss deployment considerations.

**Answer:** They define how updates combine rather than overwrite a state key. For **deployment considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
import operator
from typing import Annotated
from typing_extensions import TypedDict
class S(TypedDict): events: Annotated[list[str],operator.add]
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q069. [Comparison] When choose Agno vs LangGraph? Discuss deployment considerations.

**Answer:** Choose Agno for agent/team/workflow development and AgentOS serving; choose LangGraph when explicit state and graph transitions are central. For **deployment considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
choice={"rapid_agent_service":"Agno", "explicit_graph_control":"LangGraph"}
print(choice)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q070. [Comparison] Can both sit behind FastAPI? Discuss deployment considerations.

**Answer:** Yes. AgentOS is FastAPI-based; a compiled LangGraph graph can be called inside a FastAPI endpoint. For **deployment considerations**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
app=FastAPI()
@app.get("/health")
def health():return {"ok":True}
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

## Round: Observability

### Q071. [FastAPI] Why use response_model? Discuss observability.

**Answer:** It validates and filters serialized responses, reducing accidental field exposure. For **observability**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from pydantic import BaseModel
class Public(BaseModel): name: str
print(Public(name="A").model_dump())
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q072. [FastAPI] How does Depends help? Discuss observability.

**Answer:** It injects reusable dependencies, such as authentication and DB sessions. For **observability**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import Depends
def current_user(): return "demo"
# route parameter: user: str = Depends(current_user)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q073. [FastAPI] How do you handle 404? Discuss observability.

**Answer:** Raise HTTPException with a 404 status code. For **observability**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import HTTPException
# raise HTTPException(status_code=404, detail="Missing")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q074. [FastAPI] Why use lifespan? Discuss observability.

**Answer:** Initialize and clean up shared resources at app startup and shutdown. For **observability**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from contextlib import asynccontextmanager
@asynccontextmanager
async def lifespan(app):
    print("start"); yield; print("stop")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q075. [FastAPI] How do you test routes? Discuss observability.

**Answer:** Use TestClient and override dependencies where appropriate. For **observability**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
app=FastAPI()
@app.get("/")
def root(): return {"ok":True}
assert TestClient(app).get("/").status_code==200
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q076. [Agno] What does AgentOS add? Discuss observability.

**Answer:** It exposes registered agents, teams, and workflows through a FastAPI runtime with operational features. For **observability**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from agno.agent import Agent
from agno.os import AgentOS
# os = AgentOS(agents=[Agent(name="Helper")])
# app = os.get_app()
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q077. [LangGraph] Why compile a StateGraph? Discuss observability.

**Answer:** Compilation validates structure and produces an executable graph. For **observability**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict): x:int
g=StateGraph(S);g.add_node("double",lambda s:{"x":s["x"]*2});g.add_edge(START,"double");g.add_edge("double",END);print(g.compile().invoke({"x":3}))
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q078. [LangGraph] What are state reducers? Discuss observability.

**Answer:** They define how updates combine rather than overwrite a state key. For **observability**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
import operator
from typing import Annotated
from typing_extensions import TypedDict
class S(TypedDict): events: Annotated[list[str],operator.add]
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q079. [Comparison] When choose Agno vs LangGraph? Discuss observability.

**Answer:** Choose Agno for agent/team/workflow development and AgentOS serving; choose LangGraph when explicit state and graph transitions are central. For **observability**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
choice={"rapid_agent_service":"Agno", "explicit_graph_control":"LangGraph"}
print(choice)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q080. [Comparison] Can both sit behind FastAPI? Discuss observability.

**Answer:** Yes. AgentOS is FastAPI-based; a compiled LangGraph graph can be called inside a FastAPI endpoint. For **observability**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
app=FastAPI()
@app.get("/health")
def health():return {"ok":True}
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

## Round: Scaling And Concurrency

### Q081. [FastAPI] Why use response_model? Discuss scaling and concurrency.

**Answer:** It validates and filters serialized responses, reducing accidental field exposure. For **scaling and concurrency**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from pydantic import BaseModel
class Public(BaseModel): name: str
print(Public(name="A").model_dump())
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q082. [FastAPI] How does Depends help? Discuss scaling and concurrency.

**Answer:** It injects reusable dependencies, such as authentication and DB sessions. For **scaling and concurrency**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import Depends
def current_user(): return "demo"
# route parameter: user: str = Depends(current_user)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q083. [FastAPI] How do you handle 404? Discuss scaling and concurrency.

**Answer:** Raise HTTPException with a 404 status code. For **scaling and concurrency**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import HTTPException
# raise HTTPException(status_code=404, detail="Missing")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q084. [FastAPI] Why use lifespan? Discuss scaling and concurrency.

**Answer:** Initialize and clean up shared resources at app startup and shutdown. For **scaling and concurrency**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from contextlib import asynccontextmanager
@asynccontextmanager
async def lifespan(app):
    print("start"); yield; print("stop")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q085. [FastAPI] How do you test routes? Discuss scaling and concurrency.

**Answer:** Use TestClient and override dependencies where appropriate. For **scaling and concurrency**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
app=FastAPI()
@app.get("/")
def root(): return {"ok":True}
assert TestClient(app).get("/").status_code==200
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q086. [Agno] What does AgentOS add? Discuss scaling and concurrency.

**Answer:** It exposes registered agents, teams, and workflows through a FastAPI runtime with operational features. For **scaling and concurrency**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from agno.agent import Agent
from agno.os import AgentOS
# os = AgentOS(agents=[Agent(name="Helper")])
# app = os.get_app()
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q087. [LangGraph] Why compile a StateGraph? Discuss scaling and concurrency.

**Answer:** Compilation validates structure and produces an executable graph. For **scaling and concurrency**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict): x:int
g=StateGraph(S);g.add_node("double",lambda s:{"x":s["x"]*2});g.add_edge(START,"double");g.add_edge("double",END);print(g.compile().invoke({"x":3}))
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q088. [LangGraph] What are state reducers? Discuss scaling and concurrency.

**Answer:** They define how updates combine rather than overwrite a state key. For **scaling and concurrency**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
import operator
from typing import Annotated
from typing_extensions import TypedDict
class S(TypedDict): events: Annotated[list[str],operator.add]
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q089. [Comparison] When choose Agno vs LangGraph? Discuss scaling and concurrency.

**Answer:** Choose Agno for agent/team/workflow development and AgentOS serving; choose LangGraph when explicit state and graph transitions are central. For **scaling and concurrency**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
choice={"rapid_agent_service":"Agno", "explicit_graph_control":"LangGraph"}
print(choice)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q090. [Comparison] Can both sit behind FastAPI? Discuss scaling and concurrency.

**Answer:** Yes. AgentOS is FastAPI-based; a compiled LangGraph graph can be called inside a FastAPI endpoint. For **scaling and concurrency**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
app=FastAPI()
@app.get("/health")
def health():return {"ok":True}
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

## Round: Production Incident

### Q091. [FastAPI] Why use response_model? Discuss production incident.

**Answer:** It validates and filters serialized responses, reducing accidental field exposure. For **production incident**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from pydantic import BaseModel
class Public(BaseModel): name: str
print(Public(name="A").model_dump())
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q092. [FastAPI] How does Depends help? Discuss production incident.

**Answer:** It injects reusable dependencies, such as authentication and DB sessions. For **production incident**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import Depends
def current_user(): return "demo"
# route parameter: user: str = Depends(current_user)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q093. [FastAPI] How do you handle 404? Discuss production incident.

**Answer:** Raise HTTPException with a 404 status code. For **production incident**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import HTTPException
# raise HTTPException(status_code=404, detail="Missing")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q094. [FastAPI] Why use lifespan? Discuss production incident.

**Answer:** Initialize and clean up shared resources at app startup and shutdown. For **production incident**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from contextlib import asynccontextmanager
@asynccontextmanager
async def lifespan(app):
    print("start"); yield; print("stop")
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q095. [FastAPI] How do you test routes? Discuss production incident.

**Answer:** Use TestClient and override dependencies where appropriate. For **production incident**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
app=FastAPI()
@app.get("/")
def root(): return {"ok":True}
assert TestClient(app).get("/").status_code==200
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q096. [Agno] What does AgentOS add? Discuss production incident.

**Answer:** It exposes registered agents, teams, and workflows through a FastAPI runtime with operational features. For **production incident**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from agno.agent import Agent
from agno.os import AgentOS
# os = AgentOS(agents=[Agent(name="Helper")])
# app = os.get_app()
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q097. [LangGraph] Why compile a StateGraph? Discuss production incident.

**Answer:** Compilation validates structure and produces an executable graph. For **production incident**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict): x:int
g=StateGraph(S);g.add_node("double",lambda s:{"x":s["x"]*2});g.add_edge(START,"double");g.add_edge("double",END);print(g.compile().invoke({"x":3}))
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q098. [LangGraph] What are state reducers? Discuss production incident.

**Answer:** They define how updates combine rather than overwrite a state key. For **production incident**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
import operator
from typing import Annotated
from typing_extensions import TypedDict
class S(TypedDict): events: Annotated[list[str],operator.add]
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q099. [Comparison] When choose Agno vs LangGraph? Discuss production incident.

**Answer:** Choose Agno for agent/team/workflow development and AgentOS serving; choose LangGraph when explicit state and graph transitions are central. For **production incident**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
choice={"rapid_agent_service":"Agno", "explicit_graph_control":"LangGraph"}
print(choice)
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

### Q100. [Comparison] Can both sit behind FastAPI? Discuss production incident.

**Answer:** Yes. AgentOS is FastAPI-based; a compiled LangGraph graph can be called inside a FastAPI endpoint. For **production incident**, explicitly identify assumptions, failure behavior, and how you would verify the implementation in a real service.

**Example:**

```python
from fastapi import FastAPI
app=FastAPI()
@app.get("/health")
def health():return {"ok":True}
```

**Difference:** FastAPI handles HTTP boundaries; Agno provides agent and AgentOS components; LangGraph controls execution with typed state and graph transitions.

Official references: https://fastapi.tiangolo.com/tutorial/ ; https://docs.agno.com/agent-os/overview.md ; https://docs.langchain.com/oss/python/langgraph/graph-api
