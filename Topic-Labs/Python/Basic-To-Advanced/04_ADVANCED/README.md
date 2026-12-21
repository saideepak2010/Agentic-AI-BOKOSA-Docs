# 04 Advanced

## Big picture in simple English

Concurrency is not automatically parallel execution. Async is useful for waiting on I/O. Threads help blocking I/O, while processes can help CPU work. Add timeouts, cancellation, safe state and observability.

## Lesson 1: async and await

**What is it?** async and await is part of this module. Concurrency is not automatically parallel execution. Async is useful for waiting on I/O. Threads help blocking I/O, while processes can help CPU work. Add timeouts, cancellation, safe state and observability.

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

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to async and await.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 2: asyncio gather

**What is it?** asyncio gather is part of this module. Concurrency is not automatically parallel execution. Async is useful for waiting on I/O. Threads help blocking I/O, while processes can help CPU work. Add timeouts, cancellation, safe state and observability.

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

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to asyncio gather.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 3: asyncio timeouts

**What is it?** asyncio timeouts is part of this module. Concurrency is not automatically parallel execution. Async is useful for waiting on I/O. Threads help blocking I/O, while processes can help CPU work. Add timeouts, cancellation, safe state and observability.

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

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to asyncio timeouts.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 4: Thread pools

**What is it?** Thread pools is part of this module. Concurrency is not automatically parallel execution. Async is useful for waiting on I/O. Threads help blocking I/O, while processes can help CPU work. Add timeouts, cancellation, safe state and observability.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(max_workers=2) as pool:
    print(list(pool.map(lambda x:x*x,[1,2,3])))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to thread pools.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 5: Process pools

**What is it?** Process pools is part of this module. Concurrency is not automatically parallel execution. Async is useful for waiting on I/O. Threads help blocking I/O, while processes can help CPU work. Add timeouts, cancellation, safe state and observability.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(max_workers=2) as pool:
    print(list(pool.map(lambda x:x*x,[1,2,3])))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to process pools.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 6: Algorithmic complexity

**What is it?** Algorithmic complexity is part of this module. Concurrency is not automatically parallel execution. Async is useful for waiting on I/O. Threads help blocking I/O, while processes can help CPU work. Add timeouts, cancellation, safe state and observability.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def summarize(values):
    return {"count":len(values),"total":sum(values),"average":sum(values)/len(values) if values else 0}
print(summarize([2,4,6]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to algorithmic complexity.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 7: Caching with lru_cache

**What is it?** Caching with lru_cache is part of this module. Concurrency is not automatically parallel execution. Async is useful for waiting on I/O. Threads help blocking I/O, while processes can help CPU work. Add timeouts, cancellation, safe state and observability.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from functools import lru_cache
@lru_cache(None)
def fib(n):return n if n<2 else fib(n-1)+fib(n-2)
print(fib(20))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to caching with lru_cache.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 8: SQLite and transactions

**What is it?** SQLite and transactions is part of this module. Concurrency is not automatically parallel execution. Async is useful for waiting on I/O. Threads help blocking I/O, while processes can help CPU work. Add timeouts, cancellation, safe state and observability.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
import sqlite3
with sqlite3.connect(":memory:") as db:
    db.execute("CREATE TABLE tasks(name TEXT)")
    db.execute("INSERT INTO tasks VALUES (?)",("learn",))
    print(db.execute("SELECT * FROM tasks").fetchall())
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to sqlite and transactions.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 9: Logging and profiling

**What is it?** Logging and profiling is part of this module. Concurrency is not automatically parallel execution. Async is useful for waiting on I/O. Threads help blocking I/O, while processes can help CPU work. Add timeouts, cancellation, safe state and observability.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def summarize(values):
    return {"count":len(values),"total":sum(values),"average":sum(values)/len(values) if values else 0}
print(summarize([2,4,6]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to logging and profiling.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 10: Testing and mocking

**What is it?** Testing and mocking is part of this module. Concurrency is not automatically parallel execution. Async is useful for waiting on I/O. Threads help blocking I/O, while processes can help CPU work. Add timeouts, cancellation, safe state and observability.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def summarize(values):
    return {"count":len(values),"total":sum(values),"average":sum(values)/len(values) if values else 0}
print(summarize([2,4,6]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to testing and mocking.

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
