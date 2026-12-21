---
title: LangGraph Workflow - Databases
permalink: /Topic-Labs/Agentic-AI/LangGraph/Workflows/Databases/
parent: /Topic-Labs/Agentic-AI/LangGraph/Workflows/
---
# LangGraph Workflow - Databases

## Documents

- [LangGraph Workflows - Databases- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Workflows - Databases- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Workflows - Databases- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Workflows - Databases- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Bind PostgreSQL checkpointer to workflow threads.
2. Bind Store to approved shared workflow facts.
3. Bind external database tools to read-only roles.
4. Bind audit/approval database separately.
5. Set environment-specific database refs.
6. Use idempotency keys for writes.

## Acceptance
- Checkpoint resume does not repeat writes.
- External DB role cannot execute arbitrary SQL.
- State database is environment scoped.

## Detailed database design

Bind PostgreSQL checkpointer, Store, approval/audit, RAG/vector and external database roles separately. Use environment-specific Azure PostgreSQL or PostgreSQL services. Hazelcast may cache status/rate limits only; checkpoint and audit remain authoritative.

Arize/Dynatrace correlate workflow quality and database/queue/SLO health.

## Test matrix

- Resume after pod/process restart.
- Replay external mutation with idempotency key.
- Restore checkpointer and approval database consistently.

## Detailed implementation

Use PostgreSQL checkpointer for workflow threads, Store for approved cross-thread facts and external DB tools for source operations.

### Azure/PostgreSQL
Use Azure PostgreSQL or approved PostgreSQL. Use read-only identities for retrieval and separate transactional identities for writes.

### Replay
Persist run state and idempotency keys. Reconcile external write outcomes after timeout.

### Arize and Dynatrace
Arize evaluates workflow step/outcome quality. Dynatrace monitors checkpointer/Store/database pool, lock, latency and replay health.

### Hazelcast
Cache approved capability/lookup state only with tenant/workspace/workflow keys and invalidation.

## Acceptance checks
- Checkpoint resume does not repeat writes.
- DB roles are environment-specific.
- State DB does not bypass approval/audit.
