# Volume 1: Levels 1–4 — Foundations, Data Structures, Algorithms, OOP, SOLID & Concurrency

## Level 1: How Computers Execute Your Code
- Binary (base-2) and hexadecimal (base-16) representations.
- Why `0.1 + 0.2 !== 0.3` in binary floating point; use `decimal` (.NET), `BigDecimal` (Java), `Decimal` (Python), or integer cents (JS/TS).
- Stack vs. Heap memory; value vs. reference types; Garbage Collection.

![Execution Flow](../assets/illustrations/fig-01-execution-flow.png)

## Level 2: Programming Fundamentals Across Six Stacks
- See `code/dotnet/Program.cs`, `code/java/ProductRecord.java`, `code/python/product_and_algo.py`, `code/nodejs/product.ts`, `code/react/QuantityLinePreview.tsx`, and `code/angular/quantity-preview.component.ts`.

## Level 3: Data Structures & Algorithms
- Array/List ($O(n)$ search), Hash Table/Map ($O(1)$ avg lookup), Queue, Stack, Heap, Trie, Graph.
- Worked Two-Sum problem: $O(n)$ time, $O(n)$ space using a hash map.

![Digital City Scaling](../assets/illustrations/fig-02-digital-city-scale.png)

## Level 4: OOP, SOLID & Concurrency
- **SOLID** applied to `OrderController` (HTTP), `OrderService` (domain rules), and `OrderRepository` (persistence).
- `async/await` improves I/O throughput, not data-race safety—database constraints (`CHECK (stock >= 0)`, `UNIQUE (idempotency_key)`) remain authoritative.
