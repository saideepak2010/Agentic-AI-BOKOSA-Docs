# Smart Student Management System

- **Database Topology:** PostgreSQL (OLTP) + Snowflake (Analytics) + Firebase (Alerts)
- **Frontends:** React (customer/portal) + Angular (operations/admin) sharing DTO contracts.
- **Backend Stacks:** .NET 10, Java/Spring Boot, Python/FastAPI, Node.js/Express.
- **Production Checklist:** Idempotency keys, RBAC + object-level auth, OTel correlation IDs, readiness/liveness probes, rollback plan, and 14-stage runbook verification.
