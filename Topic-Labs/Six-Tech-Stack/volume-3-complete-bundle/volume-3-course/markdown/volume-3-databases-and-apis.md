# Volume 3: Levels 7–8 — All 7 Databases & API Integration

## Digital City Story
Ravi (Database Engineer) separates transactional order writes from analytics, document catalogs, and live delivery tracking across seven database engines while Maya (Software Architect) selects REST, GraphQL, gRPC, and SSE/WebSockets for each boundary.

![Seven-Database Architecture Map](../assets/illustrations/fig-01-seven-db-map.png)

## Level 7: Seven-Database Comparison
- **PostgreSQL:** Primary OLTP store with MVCC, `RETURNING`, CTEs, and `FOR UPDATE` row locks.
- **SQL Server:** Enterprise T-SQL stored procedures (`dbo.PlaceOrder`), `XACT_ABORT`, `UPDLOCK/HOLDLOCK`.
- **MySQL (InnoDB):** Widely deployed relational store; atomic updates and `ROW_COUNT()`.
- **Oracle Database:** Legacy/enterprise integration with PL/SQL and strong read consistency.
- **Snowflake:** Cloud data warehouse for ELT/analytics and CDC deduplication (`QUALIFY ROW_NUMBER()`). Not for OLTP point locks.
- **MongoDB:** Document store with `$lookup` aggregations and multi-document replica-set transactions.
- **Firebase Firestore & Realtime DB:** Client-facing live sync using deterministic document IDs and `runTransaction`; no SQL `JOIN`.

## Level 8: API & Integration Engineering
- **REST:** Standard resource-oriented HTTP/JSON APIs (`GET`, `POST`, `PUT`, `DELETE`, `201/400/403/404/409`).
- **GraphQL:** Flexible client-driven queries for BFF layers.
- **gRPC:** High-throughput internal microservice RPC over HTTP/2 + Protobuf.
- **WebSockets / SSE:** Real-time order status streaming to React and Angular dashboards.

![API Protocols](../assets/illustrations/fig-02-api-protocols.png)
