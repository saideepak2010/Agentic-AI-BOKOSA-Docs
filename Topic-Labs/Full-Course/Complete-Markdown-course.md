# THE FOUR BACKEND KINGDOMS
## A story-based, visual 10-day FDE field guide | React to .NET 10, Java, Python and Node.js

![The four backend kingdoms](a_vibrant_highly_detailed_isometric_cdc48a87f0.png)

> **Mission:** You are the lead React engineer at **ParcelVerse**, a fictional same-day delivery startup. Its checkout page works, but the backend is fragmented. In ten days you will trace, build, secure, test and operate one consistent Order API in four stacks. The scenario and all example data are fictional.

**Audience:** Experienced React developer new to backend engineering. **Goal:** safe first contributions and informed architecture discussions, not instant mastery. **Study rhythm:** 6-8 hours/day; 60 min concept, 90 min code reading, 120 min build, 60 min debugging, 60 min challenge, 30 min recap.

**Two implementation tracks, every day:** **Track A (No DB)** uses in-memory collections and mock adapters for fast learning; **Track B (Database)** uses PostgreSQL tables and transactions, plus a **SQL Server stored-procedure variant**. PostgreSQL procedures and SQL Server stored procedures are not interchangeable; SQL Server examples below use T-SQL. In-memory state resets on restart and is not a production persistence strategy.

**Visual map:** `React checkout -> HTTP -> middleware -> route/controller -> service -> repository -> [in-memory store | ORM + SQL | stored procedure] -> response -> React`.

**Navigation:** [Roadmap](#ten-day-mission-map) | [Stack comparison](#four-stack-translation-map) | [Database tracks](#database-and-stored-procedure-lab) | [Incidents](#production-incident-playbook) | [Assessment](#day-10-capstone-and-readiness-rubric)


## Master six-stack comparison reference

| Concept | React | Angular | .NET 10 | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|---|---|
| Entry | component/app root | bootstrap/component | Program.cs | SpringApplication | FastAPI app | Express app |
| Routing | client router | Angular Router | MapGet/controller | @GetMapping | @app.get | app.get |
| Data access | fetch/query library | HttpClient | EF/ADO.NET | JPA/JDBC | SQLAlchemy/driver | Prisma/driver |
| DI | context/props/hooks | built-in injectors | built-in container | Spring beans | Depends | manual/container |
| Async | promises/hooks | observables/promises | Task/await | futures/threads | asyncio | promises |
| Validation | form/schema | reactive validators | DTO/domain validation | Bean Validation | Pydantic | Zod/Joi |
| Auth UX | login state, protected UI | guards/interceptors | policies/handlers | Spring Security | dependencies/scopes | middleware |
| Errors | error UI/boundaries | error handler/interceptors | exception middleware | @ControllerAdvice | exception handlers | error middleware |
| Caching | query cache | service/query cache | Redis/memory | Spring Cache | Redis | Redis |
| Tests | RTL/Vitest/Jest | TestBed | xUnit | JUnit | pytest | Vitest/Jest |
| Observability | browser telemetry | interceptor telemetry | OpenTelemetry | Micrometer/OTel | OTel | OTel |
| Deployment | static/SSR frontend | static/SSR frontend | container/App Service | container/JVM | container/ASGI | container/Node |

**Not applicable directly:** React and Angular do not normally execute SQL stored procedures or own DB transactions. They call a secured backend endpoint that performs those operations. Frontend-side validation is for user experience; backend validation and authorization are mandatory.

### Six-stack story walkthrough: customer checkout

1. **React:** Riya renders the checkout form, validates basic input and posts the order.
2. **Angular:** Arun's operations dashboard receives updated order status through an API call or event-fed endpoint.
3. **.NET:** Dev's order service validates inventory and orchestrates the transaction.
4. **Java:** Maya's inventory integration checks business constraints in a Spring service.
5. **Python:** Noor's analytics worker reads committed events and updates projections.
6. **Node.js:** Sam's notification service sends customer updates asynchronously.

This is a fictional teaching topology, not a requirement to use six services in production. A modular monolith may be more appropriate for a small system.


## Ten-day mission map

| Day | Story chapter | Concepts | No-DB deliverable | DB/SP deliverable |
|---|---|---|---|---|
| 1 | The missing parcel | HTTP, status codes, REST, lifecycle, SQL | Request trace and mock GET | SELECT and schema |
| 2 | The Node gateway | TypeScript, Express, middleware, promises | CRUD with Map | PostgreSQL adapter |
| 3 | The Python detective | Python, FastAPI, validation, asyncio | CRUD with dict | SQLAlchemy adapter |
| 4 | The .NET engine room | C# 14, ASP.NET Core 10, DI, LINQ, async | Minimal API CRUD | EF Core adapter |
| 5 | The Java fortress | Java, Spring Boot, services, streams | CRUD with ConcurrentHashMap | Spring Data JPA adapter |
| 6 | The ledger room | SQL, indexes, migrations, isolation, SPs | Simulate atomic checkout | DB transaction + SQL Server SP |
| 7 | The guarded gate | JWT/OIDC, RBAC, testing, errors | Fake identity for tests | Authorization and integration tests |
| 8 | The city of services | SOLID, Clean Architecture, CQRS, events, sagas | In-process event bus | Outbox design |
| 9 | The midnight outage | logs, tracing, cache, Docker, K8s, Azure, CI/CD | Local failure drill | DB bottleneck drill |
| 10 | Launch day | full-stack integration, code review, incident response | Complete mock app | DB-backed checkout demonstration |

## Four phases

1. **Backend foundations:** HTTP request lifecycle; REST; controllers/services; DI; SQL; authentication; exception handling.
2. **One framework deeply:** C#; ASP.NET Core; EF Core; LINQ; async/await; middleware; DI. Translate the same patterns into Java, Python and Node.
3. **Enterprise architecture:** SOLID; Clean Architecture; design patterns; microservices; CQRS; events; distributed transactions.
4. **Production engineering:** logging/observability; incident debugging; DB performance; Docker; Kubernetes; Azure; CI/CD.

## Six-stack translation map

| Concept | .NET 10 | Java / Spring Boot | Python / FastAPI | Node.js / Express |
|---|---|---|---|---|
| Entry point | `Program.cs` | `@SpringBootApplication` | `app = FastAPI()` | `const app = express()` |
| Route | `MapGet` / controller | `@GetMapping` | `@app.get` | `app.get` |
| DI | `builder.Services.AddScoped` | constructor injection | `Depends` | manual or container |
| Business layer | injected service class | `@Service` | service function/class | service module |
| DTO validation | validation library / binding | Jakarta Bean Validation | Pydantic | Zod/Joi |
| ORM | EF Core | Spring Data JPA/Hibernate | SQLAlchemy | Prisma/TypeORM |
| Query syntax | LINQ | JPQL/Criteria/streams | SQLAlchemy select | ORM query builder |
| Async | `Task`, `await` | futures / virtual threads | `asyncio`, `await` | Promise, `await` |
| Middleware | ASP.NET middleware | servlet filters/interceptors | FastAPI middleware | Express middleware |
| Test | xUnit + WebApplicationFactory | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| Logging | `ILogger` | SLF4J | `logging` | Pino/Winston |
| Stored procedure | ADO.NET / EF raw SQL | JDBC / JPA | DB driver / SQLAlchemy text | driver query / Prisma raw SQL |

**Important translation:** Express has no built-in DI container comparable to ASP.NET Core or Spring; patterns are similar but framework behavior differs. `async` does not automatically mean parallel execution, and synchronous DB calls can still block.

## Story rules and domain model

ParcelVerse sells products with inventory. Each order contains `orderId`, `productId`, `quantity`, `unitPrice`, `status`, `createdAt`. Rules: quantity > 0; product must exist; inventory cannot go negative; retrying the same idempotency key must not create duplicate orders; a successful checkout should reserve stock and create an order atomically within one database. A payment provider is external, so cross-system atomicity requires a different strategy.

**API contract:** `GET /api/products`, `GET /api/products/{id}`, `POST /api/orders`, `GET /api/orders/{id}`. POST body: `{"productId":1,"quantity":2}`. Responses: `201` created, `400` invalid input, `404` missing product, `409` insufficient inventory. Never trust client-supplied prices.

## Day 1: The missing parcel

**Scene.** The React UI displays a spinner forever. You follow a request through DNS/TLS, gateway, middleware, route, service, repository and response.

**Learn:** Draw the request path; distinguish 401 vs 403, 404 vs 500; inspect browser Network tab and response headers.

**Track A - no database:** Create an in-memory list of products and return JSON from a mock route.

**Track B - database / stored procedures:** Create Product and Orders tables; run a parameterized SELECT; explain indexes and constraints.

**Production twist:** A GET returns 200 with an empty array even though the UI expects one product. Identify whether the bug is client filtering, tenant scoping or repository query.

**Acceptance checklist:** explain the request path; show one successful and one failing test; describe where validation lives; demonstrate useful error logging without leaking secrets; write a three-sentence incident note.

**Reflection:** Which React concept maps to today's backend concept? What changes if the process restarts? What fails under two simultaneous requests?

## Day 2: The Node gateway

**Scene.** A shipment clerk needs a new product endpoint in a TypeScript Express service.

**Learn:** Explain event loop, promise rejection, middleware ordering, schema validation and error middleware.

**Track A - no database:** Implement GET/POST using a Map, with input validation and tests.

**Track B - database / stored procedures:** Replace Map with a parameterized PostgreSQL repository; keep service contract unchanged.

**Production twist:** A rejected promise is not handled: reproduce and add centralized error handling.

**Acceptance checklist:** explain the request path; show one successful and one failing test; describe where validation lives; demonstrate useful error logging without leaking secrets; write a three-sentence incident note.

**Reflection:** Which React concept maps to today's backend concept? What changes if the process restarts? What fails under two simultaneous requests?

## Day 3: The Python detective

**Scene.** The inventory team runs a FastAPI service with inconsistent input validation.

**Learn:** Explain type hints, Pydantic models, Depends, async versus sync and exception handlers.

**Track A - no database:** Implement the same API with a dictionary and Pydantic request model.

**Track B - database / stored procedures:** Use SQLAlchemy session dependency; demonstrate commit/rollback.

**Production twist:** An endpoint is marked async but uses a blocking client: explain the latency risk.

**Acceptance checklist:** explain the request path; show one successful and one failing test; describe where validation lives; demonstrate useful error logging without leaking secrets; write a three-sentence incident note.

**Reflection:** Which React concept maps to today's backend concept? What changes if the process restarts? What fails under two simultaneous requests?

## Day 4: The .NET engine room

**Scene.** Checkout is powered by ASP.NET Core 10; you must add an order lookup without breaking existing consumers.

**Learn:** Explain C# records/classes/interfaces, nullable reference types, LINQ, Task, cancellation tokens, middleware and scoped DI.

**Track A - no database:** Build Minimal API endpoints using a singleton in-memory store with thread-safe access.

**Track B - database / stored procedures:** Use EF Core DbContext scoped per request, migrations and async queries.

**Production twist:** A singleton captures a scoped DbContext: diagnose lifetime mismatch and fix registrations.

**Acceptance checklist:** explain the request path; show one successful and one failing test; describe where validation lives; demonstrate useful error logging without leaking secrets; write a three-sentence incident note.

**Reflection:** Which React concept maps to today's backend concept? What changes if the process restarts? What fails under two simultaneous requests?

## Day 5: The Java fortress

**Scene.** A legacy Spring Boot inventory service exposes the same endpoint with different conventions.

**Learn:** Explain annotations, constructor injection, records/POJOs, streams, Optional, exceptions and transactions.

**Track A - no database:** Build controller-service-repository with an in-memory map.

**Track B - database / stored procedures:** Use Spring Data JPA entity/repository and @Transactional service.

**Production twist:** An N+1 query causes slow order listings: find and redesign fetch strategy.

**Acceptance checklist:** explain the request path; show one successful and one failing test; describe where validation lives; demonstrate useful error logging without leaking secrets; write a three-sentence incident note.

**Reflection:** Which React concept maps to today's backend concept? What changes if the process restarts? What fails under two simultaneous requests?

## Day 6: The ledger room

**Scene.** Two customers buy the last item simultaneously. Both appear successful until stock becomes negative.

**Learn:** Learn normalization, joins, unique constraints, ACID, isolation, optimistic locking, indexing, execution plans and SP tradeoffs.

**Track A - no database:** Simulate concurrent purchases; show why a lock is needed for shared state.

**Track B - database / stored procedures:** Perform atomic stock decrement + order insert; compare ORM transaction and SQL Server stored procedure.

**Production twist:** Reproduce a lost update; explain why an application-side read-then-write is unsafe.

**Acceptance checklist:** explain the request path; show one successful and one failing test; describe where validation lives; demonstrate useful error logging without leaking secrets; write a three-sentence incident note.

**Reflection:** Which React concept maps to today's backend concept? What changes if the process restarts? What fails under two simultaneous requests?

## Day 7: The guarded gate

**Scene.** An unauthorized customer can request another customer’s order ID.

**Learn:** Distinguish authentication, authorization, OIDC, JWT verification, claims, RBAC, object-level authorization, secret management.

**Track A - no database:** Inject a fake current-user provider in unit tests; reject unauthorized reads.

**Track B - database / stored procedures:** Test tenant-scoped DB queries, roles and 401/403/404 behavior.

**Production twist:** A token is valid but the user sees another tenant’s order: identify broken object-level authorization.

**Acceptance checklist:** explain the request path; show one successful and one failing test; describe where validation lives; demonstrate useful error logging without leaking secrets; write a three-sentence incident note.

**Reflection:** Which React concept maps to today's backend concept? What changes if the process restarts? What fails under two simultaneous requests?

## Day 8: The city of services

**Scene.** The company splits checkout, inventory and notification services; partial failures become common.

**Learn:** SOLID, Clean Architecture boundaries, CQRS, idempotency, outbox, retries, dead-letter queues, saga compensation and eventual consistency.

**Track A - no database:** Publish in-process OrderPlaced events and make handlers idempotent.

**Track B - database / stored procedures:** Write order and outbox record in one transaction; describe asynchronous delivery.

**Production twist:** Payment succeeds but inventory reservation fails: propose compensation and reconciliation.

**Acceptance checklist:** explain the request path; show one successful and one failing test; describe where validation lives; demonstrate useful error logging without leaking secrets; write a three-sentence incident note.

**Reflection:** Which React concept maps to today's backend concept? What changes if the process restarts? What fails under two simultaneous requests?

## Day 9: The midnight outage

**Scene.** Checkout latency jumps after deployment and pods restart repeatedly.

**Learn:** Structured logs, correlation IDs, traces, metrics, health probes, Docker, K8s, AKS, CI/CD and DB query plans.

**Track A - no database:** Introduce an artificial timeout; follow logs and trace IDs.

**Track B - database / stored procedures:** Diagnose slow query with EXPLAIN; add appropriate index and verify improvement.

**Production twist:** Differentiate CrashLoopBackOff, readiness failure, DB connection exhaustion and memory pressure.

**Acceptance checklist:** explain the request path; show one successful and one failing test; describe where validation lives; demonstrate useful error logging without leaking secrets; write a three-sentence incident note.

**Reflection:** Which React concept maps to today's backend concept? What changes if the process restarts? What fails under two simultaneous requests?

## Day 10: Launch day

**Scene.** You own a thin vertical slice: React order form through backend to persistence and an incident runbook.

**Learn:** Practice code review, feature flags, safe rollout, rollback, documentation and acceptance testing.

**Track A - no database:** Demo React + any one backend with mock repository and automated tests.

**Track B - database / stored procedures:** Demo DB-backed checkout with transaction, stored procedure alternative and integration tests.

**Production twist:** Present a five-minute incident response: symptom, evidence, hypothesis, mitigation, verification, follow-up.

**Acceptance checklist:** explain the request path; show one successful and one failing test; describe where validation lives; demonstrate useful error logging without leaking secrets; write a three-sentence incident note.

**Reflection:** Which React concept maps to today's backend concept? What changes if the process restarts? What fails under two simultaneous requests?

## Hands-on cross-stack API snippets

These are **teaching slices**, not standalone applications; setup, package references and imports are shown separately in official documentation.

### Node.js / Express: no DB

```ts
const products = new Map<number, { id: number; name: string }>([[1, {id: 1, name: 'Parcel Box'}]]);
app.get('/api/products/:id', (req, res) => {
  const item = products.get(Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Not found' });
  return res.json(item);
});
```

### Python / FastAPI: no DB

```python
from fastapi import FastAPI, HTTPException
app = FastAPI()
products = {1: {"id": 1, "name": "Parcel Box"}}
@app.get('/api/products/{product_id}')
def get_product(product_id: int):
    if product_id not in products:
        raise HTTPException(status_code=404, detail='Not found')
    return products[product_id]
```

### .NET 10 / Minimal API: no DB

```csharp
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
var products = new Dictionary<int, Product> { [1] = new(1, "Parcel Box") };
app.MapGet("/api/products/{id:int}", (int id) =>
    products.TryGetValue(id, out var p) ? Results.Ok(p) : Results.NotFound());
app.Run();
record Product(int Id, string Name);
```

### Java / Spring Boot: no DB

```java
@RestController
@RequestMapping("/api/products")
class ProductController {
  private final Map<Long, String> products = Map.of(1L, "Parcel Box");
  @GetMapping("/{id}")
  ResponseEntity<?> get(@PathVariable Long id) {
    String name = products.get(id);
    return name == null ? ResponseEntity.notFound().build()
      : ResponseEntity.ok(Map.of("id", id, "name", name));
  }
}
```

**Run templates (after installing the relevant SDK/runtime):**

```bash
# .NET
 dotnet new web -n ParcelApi -f net10.0
 cd ParcelApi && dotnet run
# Python (in a separate directory)
 python -m venv .venv
 pip install fastapi uvicorn
 uvicorn main:app --reload
# Node (in a separate directory)
 npm init -y
 npm install express
# Java: generate a Spring Boot project with Spring Web via start.spring.io
```

## Database and stored-procedure lab

### PostgreSQL schema (DB track)

```sql
CREATE TABLE products (
  id BIGINT PRIMARY KEY,
  name TEXT NOT NULL,
  price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
  stock INT NOT NULL CHECK (stock >= 0)
);
CREATE TABLE orders (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_id BIGINT NOT NULL REFERENCES products(id),
  quantity INT NOT NULL CHECK (quantity > 0),
  unit_price NUMERIC(12,2) NOT NULL,
  idempotency_key TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
INSERT INTO products VALUES (1, 'Parcel Box', 125.00, 5);
```

### PostgreSQL atomic checkout, transaction approach

```sql
BEGIN;
UPDATE products SET stock = stock - 2
WHERE id = 1 AND stock >= 2
RETURNING price, stock;
-- Application MUST verify exactly one row was updated before inserting.
INSERT INTO orders(product_id, quantity, unit_price, idempotency_key)
VALUES (1, 2, 125.00, 'demo-key-001');
COMMIT;
```

**Critical:** This SQL is a guided demonstration, not a complete production transaction. On zero updated rows, roll back; fetch the unit price from the DB result, not from the client; on a repeated idempotency key, return the original result; use parameterized SQL; handle serialization/deadlock retries where applicable.

### SQL Server stored procedure alternative (T-SQL)

```sql
CREATE TABLE dbo.Products (
  Id bigint PRIMARY KEY, Name nvarchar(200) NOT NULL,
  Price decimal(12,2) NOT NULL, Stock int NOT NULL CHECK (Stock >= 0)
);
CREATE TABLE dbo.Orders (
  Id bigint IDENTITY PRIMARY KEY, ProductId bigint NOT NULL,
  Quantity int NOT NULL, UnitPrice decimal(12,2) NOT NULL,
  IdempotencyKey nvarchar(100) NOT NULL UNIQUE
);
GO
CREATE OR ALTER PROCEDURE dbo.PlaceOrder
  @ProductId bigint, @Quantity int, @Key nvarchar(100)
AS
BEGIN
  SET NOCOUNT ON;
  SET XACT_ABORT ON;
  IF @Quantity <= 0 THROW 50001, 'Invalid quantity', 1;
  BEGIN TRY
    BEGIN TRANSACTION;
    IF EXISTS (SELECT 1 FROM dbo.Orders WITH (UPDLOCK, HOLDLOCK)
               WHERE IdempotencyKey = @Key)
    BEGIN
      SELECT Id, ProductId, Quantity, UnitPrice FROM dbo.Orders WHERE IdempotencyKey = @Key;
      COMMIT TRANSACTION;
      RETURN;
    END;
    DECLARE @Updated TABLE (Price decimal(12,2));
    UPDATE dbo.Products SET Stock = Stock - @Quantity
      OUTPUT inserted.Price INTO @Updated
      WHERE Id = @ProductId AND Stock >= @Quantity;
    IF NOT EXISTS (SELECT 1 FROM @Updated)
      THROW 50002, 'Product missing or insufficient stock', 1;
    INSERT dbo.Orders(ProductId, Quantity, UnitPrice, IdempotencyKey)
      SELECT @ProductId, @Quantity, Price, @Key FROM @Updated;
    SELECT Id, ProductId, Quantity, UnitPrice FROM dbo.Orders WHERE Id = SCOPE_IDENTITY();
    COMMIT TRANSACTION;
  END TRY
  BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    THROW;
  END CATCH
END;
GO
```

**SP caveats:** The example assumes a unique index on `IdempotencyKey`; production implementations should also define behavior when a key is reused with different request parameters, authorization boundaries, error mapping, deadlocks and monitoring. This procedure is SQL Server-specific.

### Calling the procedure in each stack (conceptual mapping)

| Stack | Typical mechanism | Safety requirement |
|---|---|---|
| .NET | `SqlCommand` with `CommandType.StoredProcedure` or EF SQL API | Typed parameters, scoped connection, cancellation |
| Java | JDBC `CallableStatement` or JPA stored-procedure query | Bind parameters, transaction boundary |
| Python | `pyodbc` / driver cursor `execute` | Bind values, handle result sets |
| Node.js | `mssql` `request.input(...).execute('PlaceOrder')` | Typed parameters, error handling |

### When to choose each persistence mode

| Mode | Good for | Watch out for |
|---|---|---|
| No DB | learning, unit tests, demos | data lost on restart; concurrency |
| ORM | CRUD, domain models, migrations | N+1 queries, generated SQL |
| Raw parameterized SQL | performance-sensitive targeted queries | mapping and maintenance |
| Stored procedures | DB-owned business rules, existing enterprise systems | DB portability, versioning, testability |

## Advanced concepts: the same story across six stacks

| Scenario | .NET | Java | Python | Node.js |
|---|---|---|---|---|
| Concurrent checkout | async + DB atomic UPDATE | transactions + DB lock | async I/O + DB transaction | Promise + DB transaction |
| Authorization | policies/handlers | Spring Security | dependencies/scopes | auth middleware |
| Distributed cache | Redis client | Spring Cache/Redis | redis-py | ioredis |
| Background jobs | HostedService | scheduled/worker service | Celery/worker | BullMQ/worker |
| Events | message consumer + outbox | Spring messaging + outbox | worker + broker | broker consumer + outbox |
| Observability | OpenTelemetry | Micrometer/OTel | OpenTelemetry | OpenTelemetry |
| Container | Dockerfile / SDK publish | Dockerfile/buildpacks | Dockerfile | Dockerfile |

### Architecture decision cards

**SOLID:** The order service depends on `IInventoryRepository` / repository interface, not a SQL-specific implementation. Swap mock and DB adapters without rewriting checkout logic.

**Clean Architecture:** Domain rules know nothing about HTTP, SQL or message brokers. Controllers translate requests; application services orchestrate; infrastructure adapters perform I/O.

**CQRS:** Checkout commands need consistency; order-history queries can use a read-optimized model. Do not introduce separate services or databases without a real scaling/complexity need.

**Microservices:** Split only around stable business boundaries. Network calls add latency, failure modes, tracing and deployment coordination.

**Distributed transactions:** A single SQL transaction cannot atomically commit a remote payment provider. Prefer a saga/process manager with idempotent steps, compensation and reconciliation. Do not pretend an event broker gives exactly-once end-to-end business processing.

**Caching:** Cache product catalog reads with TTL and invalidation; never use a stale cache as the authoritative stock counter for checkout.

**Concurrency:** Async improves I/O scalability but does not solve race conditions. Use DB constraints, atomic updates, locks and idempotency for correctness.

## Production incident playbook

| Symptom | First evidence | Likely investigation | Safe initial response |
|---|---|---|---|
| 401 spike | token validation errors | issuer, audience, clock, signing keys | check identity config; avoid disabling auth |
| 403 spike | role/claim mismatch | policy and object ownership | inspect claims and permissions |
| 500 spike | correlated exception logs | failed dependency / regression | rollback or feature flag if warranted |
| 503 spike | readiness and upstream health | pod health, service routing, DB | isolate failing dependency |
| Slow checkout | traces + query plans | N+1, missing index, pool saturation | measure before optimizing |
| Duplicate orders | idempotency logs | retries and unique constraint | stop duplicates, reconcile records |
| CrashLoopBackOff | `kubectl describe pod`, previous logs | config, startup, OOM | restore known-good configuration |
| Queue backlog | age, retries, DLQ | poison messages, downstream outage | throttle, isolate and replay safely |

**Incident story:** At 9:05, checkout p95 latency rises. At 9:08, traces show 80% of request time in a product query. At 9:11, DB plan shows sequential scan on a growing filter. Your task: verify cardinality, propose an index, test it under realistic data, watch write overhead, deploy safely and document results. Times and measurements are fictional exercises.

## Day 10 capstone and readiness rubric

**Deliverable:** React order form; one primary backend (prefer .NET 10 if project uses .NET); the same read-only endpoint demonstrated in Java/Python/Node; mock and database repository implementations; a SQL Server stored-procedure alternative; tests; Dockerfile; README; incident runbook.

**Acceptance tests:** valid checkout creates order and decrements stock; invalid quantity returns 400; missing product 404; insufficient stock 409; repeated idempotency key does not duplicate; unauthorized cross-user read denied; parallel orders never oversell; DB outage produces safe error and traceable log.

**Score each 0-2:** HTTP tracing, language fluency, CRUD, SQL/SP reasoning, auth, tests, architecture, concurrency, observability, deployment. **0:** cannot explain; **1:** explain with help; **2:** demonstrate and troubleshoot. **16+/20:** reasonable initial FDE onboarding readiness for scoped tasks, not certification or expert status.


# PART II: DEEP-DIVE WORKSHOP COMPANION

The following 40 workshops expand the ten-day story into practical reference chapters. Each workshop is designed as a focused study session, not a claim that every advanced topic can be mastered in ten days.

## Workshop 01: HTTP and routing

**Story scene:** A customer refreshes checkout and receives a 404.

### Concept explained
Trace URL, method, route match, middleware order, status codes and response serialization. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Compare a GET with POST; identify which operations are safe and idempotent.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | fetch, URL routing, request headers, abort | HttpClient, Router, interceptors | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Create a route map and a 404 regression test. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 02: REST resource design

**Story scene:** Two teams disagree about whether checkout is an action or resource.

### Concept explained
Define nouns, URI conventions, pagination, filtering, versioning and error envelopes. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Compare POST /orders with POST /checkout; document semantics and side effects.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | typed fetch client, server-state query keys | typed HttpClient service, observable response | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Write an OpenAPI-style request and response contract. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 03: Controller-service-repository boundaries

**Story scene:** A controller contains 300 lines of pricing and SQL.

### Concept explained
Move transport validation to controller, orchestration to service and persistence to repository. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Design interfaces for mock and DB adapters.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Refactor one endpoint without changing response behavior. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 04: Dependency injection lifetimes

**Story scene:** A service works in tests but crashes under concurrent requests.

### Concept explained
Understand singleton, scoped and transient lifetime; object ownership and disposal. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Contrast .NET scoped DbContext, Spring singleton services, FastAPI Depends and Node factories.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | Context/provider boundaries; hook lifecycle | root/component injectors and service scope | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Sketch a dependency graph and mark lifetime hazards. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 05: Error handling and problem details

**Story scene:** A failed checkout returns a raw stack trace to customers.

### Concept explained
Differentiate expected domain errors, validation errors, transient faults and programmer bugs. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Map domain errors to 400/404/409 and unexpected errors to 500 with correlation IDs.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Implement a central error handler and verify no secrets leak. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 06: C# essentials for JavaScript engineers

**Story scene:** A React developer sees records, nullable annotations and pattern matching.

### Concept explained
Study value/reference types, generics, records, interfaces, properties, exceptions and nullability. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Compare JS objects with C# records and typed DTOs.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Implement Product, Order and Result types. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 07: C# LINQ and collections

**Story scene:** An order list must be filtered and grouped by status.

### Concept explained
Study IEnumerable vs IQueryable, deferred execution, Select, Where, GroupBy and ToListAsync. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Show how in-memory LINQ differs from EF-generated SQL.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Write three query examples and inspect generated SQL. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 08: C# async and cancellation

**Story scene:** A user cancels checkout but the DB call keeps running.

### Concept explained
Study Task, await, CancellationToken, timeouts, async disposal and deadlocks. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Pass request cancellation to EF Core and external HTTP calls.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | AbortController cancels fetch | unsubscribe/timeout and HttpClient cancellation | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Add cancellation behavior and a timeout test. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 09: ASP.NET Core middleware

**Story scene:** Auth logs show user identity is missing at the endpoint.

### Concept explained
Learn middleware ordering, routing, exception handling, authentication, authorization and CORS. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Draw request and response path for each middleware component.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Fix an intentionally misordered pipeline. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 10: EF Core modeling

**Story scene:** An Order entity has a relationship to Product and Customer.

### Concept explained
Learn DbContext, DbSet, keys, relationships, migrations, tracking and concurrency tokens. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Compare mock repository and EF repository.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Model entities and create a migration. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 11: EF Core query performance

**Story scene:** The order list sends hundreds of SQL statements.

### Concept explained
Learn projection, AsNoTracking, Include tradeoffs, pagination, N+1 and indexes. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Inspect SQL and query counts instead of assuming ORM efficiency.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Reduce an N+1 query to a bounded query plan. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 12: Java language essentials

**Story scene:** You inherit a Spring Boot service with unfamiliar Java syntax.

### Concept explained
Learn classes, interfaces, records, generics, exceptions, Optional, streams and collections. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Translate the same Product DTO and filter from C#.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Implement a pure pricing function and unit tests. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 13: Spring Boot dependency injection

**Story scene:** A constructor has five injected services.

### Concept explained
Learn component scanning, @Service, @Repository, constructor injection and bean lifecycle. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Compare Spring-managed beans with ASP.NET registrations.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Separate controller, service and repository. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 14: Spring Data JPA and transactions

**Story scene:** A checkout writes an order but fails to reserve inventory.

### Concept explained
Study entities, repositories, @Transactional, lazy loading, optimistic locking and flush. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Use DB constraints as the final integrity boundary.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Write a transactional service and rollback test. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 15: Python syntax and typing

**Story scene:** A Python function accepts a string where an integer is expected.

### Concept explained
Learn type hints, dataclasses, dictionaries, exceptions, comprehensions and mypy concepts. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Compare Python hints with C# compile-time types.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Implement validated domain models. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 16: FastAPI request validation

**Story scene:** A client sends negative quantities and extra fields.

### Concept explained
Study Pydantic models, status codes, dependencies and response models. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Separate input DTOs from persisted entities.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Create positive and negative endpoint tests. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 17: Python async and background work

**Story scene:** A slow synchronous call blocks requests.

### Concept explained
Understand event loop, coroutine, async driver, thread pool and CPU-bound tasks. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Distinguish async I/O from CPU parallelism.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Profile one blocking endpoint and propose a fix. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 18: Node.js event loop and promises

**Story scene:** A payment API times out and an error escapes the route.

### Concept explained
Learn Promise rejection, async/await, event-loop blocking, AbortController and timeouts. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Contrast Node concurrency with .NET tasks.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | promise rejection in event handlers, useEffect cleanup | observable subscriptions and async pipe | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Add safe timeout and error middleware. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 19: TypeScript backend design

**Story scene:** Runtime JSON violates a TypeScript interface.

### Concept explained
Learn compile-time typing versus runtime validation, discriminated unions and service interfaces. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Validate input with a runtime schema before trusting it.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Create a typed DTO plus validation boundary. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 20: Express middleware and testing

**Story scene:** An auth middleware accidentally runs after the route.

### Concept explained
Learn middleware ordering, route handlers, test clients and dependency injection by factory. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Test status codes and error paths with Supertest-style requests.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Reorder middleware and add regression tests. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 21: SQL joins and normalization

**Story scene:** Product names are copied into every order and drift over time.

### Concept explained
Study primary/foreign keys, normal forms, joins, constraints and denormalization tradeoffs. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Join orders to products while preserving order-time price snapshots.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Write SELECT with JOIN and explain indexes. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 22: SQL indexing and query plans

**Story scene:** Product search slows as records grow.

### Concept explained
Learn B-tree indexes, selectivity, composite index order, scans and plan inspection. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Compare EXPLAIN and SQL Server actual execution plans.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Propose an index and explain write overhead. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 23: Transactions and isolation

**Story scene:** Two orders both claim the final unit.

### Concept explained
Learn ACID, read committed, repeatable read, serializable, locks and optimistic concurrency. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Use atomic conditional UPDATE rather than read-modify-write.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Demonstrate oversell prevention under concurrency. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 24: SQL Server stored procedures

**Story scene:** The enterprise DBA team owns checkout business logic.

### Concept explained
Learn CREATE PROCEDURE, parameters, TRY/CATCH, XACT_ABORT and result sets. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Compare calling a procedure from four drivers.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Review the PlaceOrder procedure for error handling and idempotency. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 25: PostgreSQL functions and procedures

**Story scene:** A team attempts to paste T-SQL into PostgreSQL.

### Concept explained
Learn dialect differences, PL/pgSQL, functions versus procedures and RETURNING. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Design the same checkout contract without copying vendor-specific syntax.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Document migration risks and test cases. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 26: Authentication and OIDC

**Story scene:** A valid token belongs to a different audience.

### Concept explained
Learn issuer, audience, expiry, signing keys, OIDC discovery and secure session boundaries. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Validate JWT server-side; never rely on UI hiding a button.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | login redirect, token handling via secure session | auth service, interceptor and guards | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Write an authentication failure decision tree. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 27: Authorization and tenant isolation

**Story scene:** A user guesses another customer order ID.

### Concept explained
Learn RBAC, policy authorization, ownership checks and object-level authorization. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Require tenant/user scope in every order lookup.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | hide unauthorized actions for UX, never enforce only in UI | guard route for UX, backend still enforces tenant scope | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Write cross-tenant denial tests. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 28: Testing pyramid

**Story scene:** A green unit test suite misses broken DB migrations.

### Concept explained
Learn unit, integration, contract, end-to-end and smoke tests. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Use fake repository for business rules and real DB for transaction tests.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | React Testing Library and network mocks | TestBed, HttpTestingController | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Design tests for duplicate checkout and rollback. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 29: SOLID and design patterns

**Story scene:** Every new payment method changes the order controller.

### Concept explained
Learn single responsibility, open/closed, substitution, interface segregation and dependency inversion. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Use strategy for payment adapters; avoid unnecessary abstraction.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Refactor a conditional payment switch. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 30: Clean Architecture and boundaries

**Story scene:** Domain entities import HTTP and EF types.

### Concept explained
Separate domain, application, infrastructure and presentation dependencies. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Draw dependencies pointing inward.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Create folder layout and explain adapters. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 31: CQRS and eventual consistency

**Story scene:** Order history lags checkout by a few seconds.

### Concept explained
Learn command/read separation, read models, consistency guarantees and reconciliation. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Explain when a separate read store is overkill.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Design user-facing pending status. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 32: Microservices boundaries

**Story scene:** Teams split every controller into a service and deployments become fragile.

### Concept explained
Learn bounded contexts, service ownership, API contracts and synchronous coupling. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Compare modular monolith and microservices.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Recommend a boundary with evidence. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 33: Event-driven systems and outbox

**Story scene:** Order committed but message publish failed.

### Concept explained
Learn transactional outbox, consumer idempotency, retries and dead-letter queues. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Write order and outbox row in one DB transaction.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Describe recovery after broker downtime. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 34: Distributed transactions and sagas

**Story scene:** Payment succeeds but shipping reservation fails.

### Concept explained
Learn compensation, forward recovery, timeouts and reconciliation. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Design states Pending, Reserved, Paid, Failed and Refunded.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Draw a saga failure table. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 35: Distributed caching

**Story scene:** A cached stock count lets customers oversell.

### Concept explained
Learn TTL, invalidation, cache-aside, stampede and stale data. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Cache product descriptions but use DB for authoritative stock.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | query cache with invalidation and stale-time policy | service-level cached observable or query cache | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Design cache invalidation for price changes. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 36: Multithreading and concurrency

**Story scene:** Two requests mutate a shared in-memory dictionary.

### Concept explained
Learn race conditions, locks, atomic operations, thread safety and async distinction. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Compare C# lock, Java synchronized, Python locks and Node single-process limits.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Write a concurrent test and explain why DB remains authoritative. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 37: Docker and configuration

**Story scene:** The app runs locally but fails in a container.

### Concept explained
Learn image layers, ports, env vars, secrets, health checks and multi-stage builds. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Containerize one primary backend and configure DB host by environment.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Run a smoke test inside a container. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 38: Kubernetes and AKS

**Story scene:** New pods never become ready after rollout.

### Concept explained
Learn Deployment, Service, ConfigMap, Secret, readiness/liveness probes and resource limits. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Inspect describe/events/logs; avoid restarting blindly.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | static frontend image or hosting; runtime API base URL | compiled frontend assets; environment-specific API endpoint | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Write a deployment diagnosis checklist. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 39: Azure deployment and CI/CD

**Story scene:** A release deploys successfully but checkout breaks.

### Concept explained
Learn build/test/package/deploy stages, migrations, rollout, rollback and environment separation. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Use GitHub Actions workflow design with approval gates.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | component state, hooks, typed API client and error UI | component/service separation, HttpClient, RxJS and reactive UI | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Propose a safe rollout and rollback checklist. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.


## Workshop 40: Observability and production incidents

**Story scene:** The support team reports intermittent 503s without request IDs.

### Concept explained
Learn structured logs, metrics, traces, correlation IDs, SLOs and incident timeline. Think of the controller as the ParcelVerse reception desk, the service as the dispatcher who decides what must happen, and the repository as the records clerk. This separation makes it possible to change one implementation without changing the whole workflow. Always identify the source of truth, failure boundary and ownership of each side effect.

### Compare the four stacks
Trace React request through gateway and DB.

| Question | .NET / C# | Java / Spring | Python / FastAPI | Node / Express |
|---|---|---|---|---|
| Where does this fit? | Endpoint, DI service, EF/ADO.NET | Controller, bean, JPA/JDBC | Route, dependency, SQLAlchemy/driver | Router, service, ORM/driver |
| How do we test? | xUnit + integration host | JUnit + MockMvc | pytest + TestClient | Vitest/Jest + Supertest |
| What can fail? | Lifetime, cancellation, DB timeout | Bean config, transaction, lazy load | Validation, blocking I/O, session scope | Promise rejection, event loop, pool |

### Frontend bridge: React and Angular

| Perspective | React | Angular | Backend boundary |
|---|---|---|---|
| Application mapping | browser network timing, trace headers, error boundary | HttpInterceptor timing, error handler, correlation ID | Backend owns business invariants and persisted data |
| Error handling | Show actionable error and retry state | Handle HTTP errors in service/component | Return consistent status and sanitized error contract |
| Testing | Component test with mocked HTTP | Component/service test with HTTP testing utilities | Integration test validates real server behavior |

**Character dialogue:** Riya (React) asks what the user sees when this fails. Arun (Angular) asks which service or observable owns the response. Dev (.NET), Maya (Java), Noor (Python) and Sam (Node) verify the server-side invariant.

**Full-stack challenge:** Demonstrate this workshop from both a React customer view and an Angular operations view. Compare request payloads, loading states, permissions, and how a backend error is displayed.

### Track A: No database
1. Create a fake repository exposing `getById`, `list` and `save` operations.
2. Return predictable in-memory data for one success and one failure case.
3. Inject the fake into the service. Keep HTTP details outside the business rule.
4. Test that invalid requests do not mutate state and that errors map to expected statuses.

### Track B: Database and stored procedures
1. Create or inspect schema constraints and indexes before implementing persistence.
2. Implement a parameterized query or ORM method behind the same repository contract.
3. Where a SQL Server stored procedure exists, call it through a typed driver parameter rather than string concatenation.
4. Test rollback, missing records, duplicate requests and connection failures using a real test database.

### Debugging checkpoint
- Start with an observable symptom, not a guess.
- Capture method, route, response status, correlation ID and relevant sanitized logs.
- Follow the request through controller, service and repository; verify the database outcome separately.
- Distinguish an expected domain rejection from a system failure.

### Hands-on mission
Write a concise incident report with prevention actions. Then explain the same design in all four stacks without assuming identical framework behavior.

### Review questions with answer cues
1. **What is the source of truth?** For persistent inventory, the transactional database, not React state or a cache.
2. **What changes without a DB?** State can disappear on restart and concurrency behavior differs.
3. **Where does validation belong?** At transport boundaries and again for critical domain invariants.
4. **What proves the feature works?** Success, failure, concurrency and authorization tests, not just a 200 response.

**Completion evidence:** Save one code snippet, one test result, one failure investigation note and one comparison insight in your learning journal.



# PART III: THE ILLUSTRATED PARCELVERSE STORY

![Meet the engineering team](a_vibrant_cinematic_3d_cgi_c7e9f469a9.png)

## Meet the fictional cast

| Character | Technology | Learning role |
|---|---|---|
| Riya | React | Hooks, components, forms, data fetching and rendering |
| Arun | Angular | Services, RxJS, reactive forms, signals and guards |
| Dev | .NET 10 | C#, ASP.NET Core, LINQ, EF Core and DI |
| Maya | Java | Spring Boot, JPA and transactions |
| Noor | Python | FastAPI, Pydantic and SQLAlchemy |
| Sam | Node.js | Express, TypeScript and promises |

These are fictional characters for a learning story. The illustrations are conceptual rather than literal technical architecture diagrams.

## Episode A: Two frontends, one backend

![React and Angular connect to backend services](a_vibrant_detailed_storybook_style_4088d47775.png)

**Story:** A customer uses the React storefront while a warehouse operator uses the Angular inventory dashboard. Both read the same product API. Only the warehouse operator may change stock. The backend enforces that rule regardless of the frontend.

**Riya, React engineer:** "My component owns presentation, local interaction and feedback. The server owns pricing and inventory truth."

**Arun, Angular engineer:** "My service owns HTTP communication and my reactive form validates input for user experience. A route guard is not a replacement for backend authorization."

### React from basics to advanced

1. Basics: JSX, components, props, useState, events, conditional rendering, lists and keys.
2. Intermediate: useEffect cleanup, custom hooks, controlled forms, Context and loading/error states.
3. Advanced: server-state caching, optimistic updates, accessibility, code splitting, rendering performance, component tests.
4. Enterprise: shared DTO contracts, feature flags, correlation headers, authorization-aware UI and backward-compatible releases.

```tsx
import { useEffect, useState } from 'react';
type Product = { id: number; name: string };
export function Products() {
  const [items, setItems] = useState<Product[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/products', { signal: controller.signal })
      .then(r => { if (!r.ok) throw new Error('Request failed'); return r.json(); })
      .then(setItems)
      .catch(e => { if (e.name !== 'AbortError') setError(e.message); });
    return () => controller.abort();
  }, []);
  return <section>{error && <p role="alert">{error}</p>}{items.map(x => <p key={x.id}>{x.name}</p>)}</section>;
}
```

**React mission:** Build an order form, show loading and empty states, and handle HTTP 409 when stock is insufficient. Test the failure path.

### Angular from basics to advanced

1. Basics: TypeScript, standalone components, templates, bindings, inputs/outputs and dependency injection.
2. Intermediate: HttpClient, services, routing, reactive forms, validators, RxJS and async pipe.
3. Advanced: interceptors, signals, change detection, lazy loading, state management and component tests.
4. Enterprise: generated API clients, telemetry, accessibility, permissions and safe deployment.

```ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
export interface Product { id: number; name: string; }
@Injectable({ providedIn: 'root' })
export class ProductApi {
  private http = inject(HttpClient);
  list() { return this.http.get<Product[]>('/api/products'); }
}
```

**Angular mission:** Build an inventory table with a reactive stock adjustment form. Add an interceptor to propagate a correlation ID. Test 403 unauthorized response handling.

### React versus Angular in the same story

| Concern | React | Angular | Shared contract |
|---|---|---|---|
| UI | function components | components/templates | JSON DTOs |
| Local state | hooks | signals | not authoritative stock |
| HTTP | fetch/client | HttpClient | REST/status codes |
| Async | promises/query tools | RxJS | cancellation and retries |
| Forms | controlled/forms library | reactive forms | server validation |
| Navigation | protected routes | guards | server authorization |
| Tests | component tests | TestBed tests | API contract tests |

## Episode B: The backend dispatch room

![ParcelVerse application architecture](a_vibrant_detailed_storybook_style_4088d47775.png)

**Story:** Dev, Maya, Noor and Sam each implement `GET /api/products/1`. The framework syntax differs, but the API contract stays consistent. React and Angular should not need four separate business rules.

**Request path:** frontend -> HTTP -> authentication middleware -> controller/route -> application service -> repository -> in-memory data or SQL/ORM/stored procedure -> JSON response.

**No-DB chapter:** implement a fake repository and deterministic products. **DB chapter:** implement PostgreSQL tables and atomic checkout. **Stored-procedure chapter:** use SQL Server `dbo.PlaceOrder` with typed parameters. **Advanced chapter:** introduce outbox events and a compensating saga for remote payment failures.

**Challenge:** Swap fake persistence for database persistence without rewriting the domain service. Add integration tests for rollback and idempotency.

## Episode C: The database vault mystery

![Investigating the failed checkout](a_highly_detailed_colorful_cinematic_b0019dacb8.png)

**Story:** Two users simultaneously buy the last item. Both frontends display the same stale stock value. The backend must allow only one checkout.

1. Reproduce two simultaneous requests with stock = 1.
2. Use a conditional atomic stock update and check affected row count.
3. Insert the order within the same transaction.
4. Roll back on failure; return HTTP 409.
5. Retry with the same idempotency key and verify no duplicate order.
6. Inspect query plans and locking behavior under load.

**Advanced lesson:** A local DB transaction cannot atomically undo a remote payment. Design a saga with compensation and reconciliation.

## Episode D: The midnight launch

![ParcelVerse production launch](a_vibrant_detailed_3d_animated_a0ef583be0.png)

**Story:** React and Angular deploy alongside the backend. A new release causes intermittent 503 errors. The team investigates systematically rather than immediately changing code.

- React and Angular engineers check browser requests, response codes and correlation IDs.
- .NET engineer checks middleware, readiness and dependency timeouts.
- Java engineer checks transaction latency and connection pools.
- Python engineer checks blocking I/O and worker saturation.
- Node engineer checks event-loop delays and rejected promises.
- Everyone checks pod events, traces, database metrics, deployment history and rollback criteria.

**Exercise:** Draw the real production request path with React, Angular, gateway, .NET, Java, Python, Node, Redis, SQL, message broker, Docker, Kubernetes and Azure. Separate synchronous requests from asynchronous events and deployment flow.

**Image attribution:** Visual in this file was generated with Microsoft Copilot.

## Further study and official references

- [.NET 10 overview](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/overview)
- [.NET documentation](https://learn.microsoft.com/en-us/dotnet/)
- [ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/)
- [EF Core](https://learn.microsoft.com/en-us/ef/core/)
- [Spring Boot](https://docs.spring.io/spring-boot/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [Node.js](https://nodejs.org/en/learn)
- [Express](https://expressjs.com/)
- [PostgreSQL](https://www.postgresql.org/docs/)
- [SQL Server T-SQL](https://learn.microsoft.com/en-us/sql/t-sql/)
- [Kubernetes](https://kubernetes.io/docs/)
- [OpenTelemetry](https://opentelemetry.io/docs/)

**Illustration credit:** Visual in this file was generated with Microsoft Copilot.

- [105 page illustrated pdf course](./105-Page-Illustrated-PDF-Course.pdf)