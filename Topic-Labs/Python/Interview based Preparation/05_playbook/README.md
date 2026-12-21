# Python Interview Playbook

## Answering framework

For each problem: (1) restate assumptions, (2) clarify input constraints, (3) present baseline, (4) optimize, (5) discuss time/space complexity, (6) test empty/duplicate/large inputs, (7) explain production failure modes.

## 6-week study plan

| Week | Focus | Deliverable |
|---|---|---|
| 1 | Python syntax, data model, collections | 30 coding exercises |
| 2 | Algorithms, complexity, recursion | 25 timed solutions |
| 3 | OOP, typing, generators, decorators | Small typed package |
| 4 | Async, threads, processes, SQLite | Concurrent job runner |
| 5 | FastAPI, Pydantic, tests, security | CRUD API with tests |
| 6 | Agno, LangGraph, RAG, system design | Agent API architecture review |

## Practice drills

1. Implement LRU cache using `OrderedDict`; analyze O(1) expected operations.
2. Explain shallow versus deep copy using nested lists.
3. Compare `asyncio.gather` and sequential awaits.
4. Build FastAPI request validation, dependency overrides, and error handlers.
5. Describe LangGraph state reducers, checkpoints, retries, and human approval.
6. Describe Agno Agent vs Team vs Workflow and how AgentOS serves them.
7. Design tenant-isolated RAG with citations, authorization, and evaluation.

## Live coding template

```python
def solve(values: list[int]) -> int:
    if not values:
        return 0
    return sum(values)

assert solve([]) == 0
assert solve([1, 2, 3]) == 6
```

## Senior/lead round rubric

State the trade-off; describe blast radius; identify observability and rollback; separate business logic from HTTP/framework code; address tenant security, concurrency, cost, and operational ownership.
