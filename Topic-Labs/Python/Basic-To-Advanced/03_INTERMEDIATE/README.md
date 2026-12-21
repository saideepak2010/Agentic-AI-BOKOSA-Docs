# 03 Intermediate

## Big picture in simple English

Keep code small and readable. Classes group behavior and state. Type hints explain expected data. Exceptions describe failures. Context managers clean up resources. Tests prove the behavior you expect.

## Lesson 1: Classes and self

**What is it?** Classes and self is part of this module. Keep code small and readable. Classes group behavior and state. Type hints explain expected data. Exceptions describe failures. Context managers clean up resources. Tests prove the behavior you expect.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from dataclasses import dataclass
@dataclass
class Product:
    name:str
    price:float
print(Product("Book",12.5))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to classes and self.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 2: Dataclasses

**What is it?** Dataclasses is part of this module. Keep code small and readable. Classes group behavior and state. Type hints explain expected data. Exceptions describe failures. Context managers clean up resources. Tests prove the behavior you expect.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from dataclasses import dataclass
@dataclass
class Product:
    name:str
    price:float
print(Product("Book",12.5))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to dataclasses.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 3: Inheritance vs composition

**What is it?** Inheritance vs composition is part of this module. Keep code small and readable. Classes group behavior and state. Type hints explain expected data. Exceptions describe failures. Context managers clean up resources. Tests prove the behavior you expect.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from dataclasses import dataclass
@dataclass
class Product:
    name:str
    price:float
print(Product("Book",12.5))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to inheritance vs composition.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 4: Type annotations

**What is it?** Type annotations is part of this module. Keep code small and readable. Classes group behavior and state. Type hints explain expected data. Exceptions describe failures. Context managers clean up resources. Tests prove the behavior you expect.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def summarize(values):
    return {"count":len(values),"total":sum(values),"average":sum(values)/len(values) if values else 0}
print(summarize([2,4,6]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to type annotations.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 5: Exception design

**What is it?** Exception design is part of this module. Keep code small and readable. Classes group behavior and state. Type hints explain expected data. Exceptions describe failures. Context managers clean up resources. Tests prove the behavior you expect.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def summarize(values):
    return {"count":len(values),"total":sum(values),"average":sum(values)/len(values) if values else 0}
print(summarize([2,4,6]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to exception design.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 6: Files with pathlib

**What is it?** Files with pathlib is part of this module. Keep code small and readable. Classes group behavior and state. Type hints explain expected data. Exceptions describe failures. Context managers clean up resources. Tests prove the behavior you expect.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from pathlib import Path
from tempfile import TemporaryDirectory
with TemporaryDirectory() as d:
    p=Path(d)/"note.txt"
    p.write_text("hello",encoding="utf-8")
    print(p.read_text(encoding="utf-8"))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to files with pathlib.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 7: JSON serialization

**What is it?** JSON serialization is part of this module. Keep code small and readable. Classes group behavior and state. Type hints explain expected data. Exceptions describe failures. Context managers clean up resources. Tests prove the behavior you expect.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
import json
record={"name":"Sai","score":90}
print(json.loads(json.dumps(record)).get("name"))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to json serialization.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 8: CSV processing

**What is it?** CSV processing is part of this module. Keep code small and readable. Classes group behavior and state. Type hints explain expected data. Exceptions describe failures. Context managers clean up resources. Tests prove the behavior you expect.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(max_workers=2) as pool:
    print(list(pool.map(lambda x:x*x,[1,2,3])))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to csv processing.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 9: Decorators

**What is it?** Decorators is part of this module. Keep code small and readable. Classes group behavior and state. Type hints explain expected data. Exceptions describe failures. Context managers clean up resources. Tests prove the behavior you expect.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from functools import wraps
def traced(fn):
    @wraps(fn)
    def run(*a,**kw):
        print("call",fn.__name__)
        return fn(*a,**kw)
    return run
@traced
def add(a,b):return a+b
print(add(2,3))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to decorators.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 10: Context managers

**What is it?** Context managers is part of this module. Keep code small and readable. Classes group behavior and state. Type hints explain expected data. Exceptions describe failures. Context managers clean up resources. Tests prove the behavior you expect.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def summarize(values):
    return {"count":len(values),"total":sum(values),"average":sum(values)/len(values) if values else 0}
print(summarize([2,4,6]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to context managers.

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
