# Python Interview Quick Preparation Guide

## 30-minute revision

- 0–5 min: list/dict/set/tuple; mutability, hashing, slicing.
- 5–10 min: closures, decorators, generators, context managers.
- 10–15 min: Big O; dict lookup, sorting, BFS/DFS, two pointers.
- 15–20 min: async event loop, blocking calls, threads vs processes.
- 20–25 min: FastAPI routing, Pydantic, Depends, lifespan, tests.
- 25–30 min: Agno AgentOS vs LangGraph StateGraph, checkpoints, security.

## Quick reference

| Question | One-line answer |
|---|---|
| `==` vs `is` | Value equality vs object identity |
| `list` vs `tuple` | Mutable sequence vs immutable sequence |
| `yield` | Creates lazy generator iteration |
| `async def` | Declares coroutine; use `await` for awaitables |
| GIL | CPython execution constraint; distinguish I/O vs CPU workloads |
| `Depends` | FastAPI dependency injection |
| Pydantic | Data parsing and validation |
| LangGraph | Explicit stateful graph orchestration |
| Agno | Agents, teams, workflows and AgentOS serving |

## 10 high-value prompts

1. What happens with mutable default arguments?
2. How do you prevent SQL injection?
3. Why does blocking I/O inside `async def` hurt concurrency?
4. How do you test FastAPI dependencies?
5. What is the purpose of a lifespan context manager?
6. How do you handle request retries safely?
7. What are LangGraph state reducers?
8. How do you persist and resume agent state?
9. How does Agno AgentOS differ from a custom FastAPI wrapper?
10. How do you design a secure multi-tenant RAG API?

## Final checklist

- [ ] Explain every line in your solution.
- [ ] Give complexity and edge cases.
- [ ] Mention testing, security, and observability.
- [ ] Know when to choose simple Python functions over frameworks.
