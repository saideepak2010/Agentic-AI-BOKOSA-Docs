# Python Concepts, Scenarios and Use Cases

Each case explains a real production concern. Examples are local demonstrations, not production-ready distributed implementations.

## Scenario 1: API fan-out

**When/why:** Independent network requests can run concurrently; limit simultaneous calls.

```python
import asyncio
async def fetch(name):
    await asyncio.sleep(.01)
    return {"name":name,"ok":True}
async def main(): print(await asyncio.gather(fetch("users"),fetch("products")))
asyncio.run(main())
```

**Interview follow-up:** What changes when multiple processes, retries, failures, and user permissions are involved?

## Scenario 2: Payment idempotency

**When/why:** Deduplicate repeated operation IDs before side effects.

```python
processed=set()
def charge(key,amount):
    if key in processed: return "duplicate"
    processed.add(key); return f"charged {amount}"
print(charge("abc",100),charge("abc",100))
```

**Interview follow-up:** What changes when multiple processes, retries, failures, and user permissions are involved?

## Scenario 3: Retry transient errors

**When/why:** Use bounded retries; do not retry permanent validation errors.

```python
def retry(fn,attempts=3):
    for i in range(attempts):
        try: return fn()
        except TimeoutError:
            if i==attempts-1: raise
print(retry(lambda: "ok"))
```

**Interview follow-up:** What changes when multiple processes, retries, failures, and user permissions are involved?

## Scenario 4: Streaming large data

**When/why:** Generators avoid materializing the whole input.

```python
def records():
    for i in range(1000000): yield i
print(sum(x for x in records() if x<10))
```

**Interview follow-up:** What changes when multiple processes, retries, failures, and user permissions are involved?

## Scenario 5: Inventory transaction

**When/why:** Commit related updates together; rollback on failure.

```python
import sqlite3
db=sqlite3.connect(":memory:")
db.execute("CREATE TABLE stock(qty INT)")
db.execute("INSERT INTO stock VALUES (10)")
with db: db.execute("UPDATE stock SET qty=qty-1 WHERE qty>0")
print(db.execute("SELECT * FROM stock").fetchall())
```

**Interview follow-up:** What changes when multiple processes, retries, failures, and user permissions are involved?

## Scenario 6: Data validation

**When/why:** Reject invalid inputs at boundaries.

```python
def quantity(value):
    n=int(value)
    if n<0: raise ValueError("negative quantity")
    return n
print(quantity("5"))
```

**Interview follow-up:** What changes when multiple processes, retries, failures, and user permissions are involved?

## Scenario 7: Background jobs

**When/why:** Return a job identifier and track status in persistent storage in production.

```python
jobs={}
def submit(job_id): jobs[job_id]="queued"
def complete(job_id): jobs[job_id]="done"
submit("j1"); complete("j1"); print(jobs)
```

**Interview follow-up:** What changes when multiple processes, retries, failures, and user permissions are involved?

## Scenario 8: Observability

**When/why:** Measure duration and log outcomes.

```python
from time import perf_counter
start=perf_counter(); result=sum(range(1000))
print({"result":result,"seconds":perf_counter()-start})
```

**Interview follow-up:** What changes when multiple processes, retries, failures, and user permissions are involved?

## Scenario 9: Rate limiting

**When/why:** Bound requests within a time window.

```python
from collections import deque
q=deque()
def allow(now,limit=3,window=10):
    while q and q[0]<=now-window: q.popleft()
    if len(q)>=limit:return False
    q.append(now);return True
print([allow(i) for i in [1,2,3,4,12]])
```

**Interview follow-up:** What changes when multiple processes, retries, failures, and user permissions are involved?

## Scenario 10: RAG retrieval

**When/why:** Rank document snippets before passing them to an LLM; demo uses word overlap.

```python
docs=["python async await", "fastapi dependency injection", "langgraph graph state"]
def score(q,d): return len(set(q.lower().split()) & set(d.lower().split()))
print(sorted(docs,key=lambda d:score("graph state",d),reverse=True))
```

**Interview follow-up:** What changes when multiple processes, retries, failures, and user permissions are involved?
