# Key Python Topics with Examples

Python 3.11+; copy each block into a .py file.

## 1. Names and values

Assignment binds names to objects.

```python
x = 3
y = x
print(y)
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 2. Mutable vs immutable

Lists can change; tuples cannot be assigned by index.

```python
a = [1, 2]
a.append(3)
print(a)
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 3. Identity vs equality

== compares values; is compares identity.

```python
a = [1]; b = [1]
print(a == b, a is b)
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 4. Slicing

Slices produce subsequences and support steps.

```python
print("python"[::-1])
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 5. Comprehensions

Build collections from iterable transformations.

```python
print([x*x for x in range(5) if x%2 == 0])
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 6. Generators

yield produces values lazily.

```python
def squares(n):
    for i in range(n): yield i*i
print(list(squares(4)))
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 7. Decorators

Wrap functions to add behavior.

```python
from functools import wraps
def trace(fn):
    @wraps(fn)
    def inner(*a, **kw):
        print("calling", fn.__name__)
        return fn(*a, **kw)
    return inner
@trace
def add(a,b): return a+b
print(add(2,3))
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 8. Context managers

with guarantees cleanup when exiting scope.

```python
from contextlib import contextmanager
@contextmanager
def resource():
    print("open")
    try: yield "resource"
    finally: print("close")
with resource() as r: print(r)
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 9. Exceptions

Catch expected errors specifically.

```python
try: print(5/0)
except ZeroDivisionError: print("cannot divide by zero")
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 10. Dataclasses

Generate common class methods from fields.

```python
from dataclasses import dataclass
@dataclass
class Item:
    name: str
    price: float
print(Item("book", 10))
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 11. Type hints

Hints document interfaces; Python does not enforce them automatically.

```python
def greet(name: str) -> str: return "Hi " + name
print(greet("Sai"))
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 12. Asyncio

await suspends a coroutine so other work can run.

```python
import asyncio
async def job(n):
    await asyncio.sleep(.01)
    return n*n
async def main(): print(await asyncio.gather(job(2),job(3)))
asyncio.run(main())
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 13. Threads

Threads help with many blocking I/O tasks.

```python
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor() as ex: print(list(ex.map(lambda x:x*x, range(4))))
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 14. Processes

Processes can parallelize CPU work, with serialization overhead.

```python
import multiprocessing
print("CPU count:", multiprocessing.cpu_count())
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 15. Collections

Counter and defaultdict simplify aggregation.

```python
from collections import Counter
print(Counter("banana"))
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 16. Sorting

sorted supports custom keys and stable ordering.

```python
people=[("A",30),("B",20)]
print(sorted(people,key=lambda p:p[1]))
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 17. Closures

Nested functions capture enclosing variables.

```python
def multiplier(k):
    def inner(x): return x*k
    return inner
print(multiplier(3)(4))
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 18. Iterators

iter and next drive the iteration protocol.

```python
it=iter([10,20]); print(next(it),next(it))
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 19. Copying

Shallow copy preserves references to nested objects.

```python
import copy
a=[[1]]; b=copy.copy(a); b[0].append(2); print(a)
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 20. Testing

Assert expected outputs; isolate side effects.

```python
def double(x): return x*2
assert double(3)==6
print("passed")
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 21. SQL parameterization

Use placeholders, never string-concatenate untrusted values.

```python
import sqlite3
db=sqlite3.connect(":memory:")
db.execute("CREATE TABLE t(x TEXT)")
db.execute("INSERT INTO t VALUES (?)",("safe",))
print(db.execute("SELECT * FROM t").fetchall())
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 22. Logging

Use structured messages rather than print in services.

```python
import logging
logging.basicConfig(level=logging.INFO)
logging.info("job_complete id=%s",42)
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 23. Caching

Memoize deterministic expensive calculations.

```python
from functools import lru_cache
@lru_cache(None)
def fib(n): return n if n<2 else fib(n-1)+fib(n-2)
print(fib(20))
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 24. Serialization

JSON handles basic interoperable data types.

```python
import json
print(json.loads(json.dumps({"ok":True,"count":3})))
```

**Try:** Change inputs, predict output, and add an edge-case assertion.

## 25. Pathlib

Path objects simplify filesystem operations.

```python
from pathlib import Path
print(Path("logs") / "app.log")
```

**Try:** Change inputs, predict output, and add an edge-case assertion.
