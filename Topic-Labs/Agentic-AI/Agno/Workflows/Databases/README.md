---
title: Agno Workflow - Databases
permalink: /Topic-Labs/Agentic-AI/Agno/Workflows/Databases/
parent: /Topic-Labs/Agentic-AI/Agno/Workflows/
---
# Agno Workflow - Databases

## Documents

- [Agno Workflows - Databases- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Workflows - Databases- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Workflows - Databases- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Workflows - Databases- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation

Separate workflow session/run state, external source tool databases, vector/content, approval/audit and queue/DLQ storage.

## Azure/PostgreSQL

Use Azure PostgreSQL/PostgreSQL for workflow state and audit. Use Azure SQL or managed vector-capable stores for enterprise data. Use read-only identities for external retrieval.

## Replay

Use workflow/run IDs and idempotency keys for writes. Store state transitions durably and reconcile external writes after timeout.

## Arize and Dynatrace

Arize evaluates workflow outcomes and step quality. Dynatrace tracks DB pool, lock, latency and replay/DLQ health.

## Hazelcast

Cache approved step capability/result metadata only, keyed by tenant/workspace/workflow revision. Invalidate on spec/source/role change.

## Steps
1. Bind workflow session/run database.
2. Bind external read-only database tools separately.
3. Bind approval/audit database.
4. Bind RAG/vector storage if workflow is knowledge-enabled.
5. Use one database binding set per environment.
6. Use idempotency keys for external writes.

## Acceptance
- Workflow state and external writes are recoverable.
- Direct SQL bypass does not bypass approval.
- Environment database refs cannot cross dev/prod.
- Replay cannot repeat external writes.
- DB roles are environment-specific.
- State database does not bypass approval/audit.
