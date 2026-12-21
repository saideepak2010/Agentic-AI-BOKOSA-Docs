---
title: LangGraph Normal Agent - Databases
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Databases/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - Databases

## Documents

- [LangGraph Normal-Agent - Databases- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Normal-Agent - Databases- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Normal-Agent - Databases- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Normal-Agent - Databases- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Configure PostgreSQL checkpointer for production threads.
2. Configure Store for approved cross-thread facts.
3. Configure external tool databases separately.
4. Use SQLite only for local development.
5. Bind database refs per environment.
6. Set thread ID, checkpoint retention and backup policy.

## Acceptance
- Checkpointer and Store are not used for authorization.
- Thread state is isolated by workspace/tenant.
- Pod restart preserves durable checkpoint state.

## Detailed database design

Use PostgreSQL or Azure Database for PostgreSQL for checkpointer and Store. PostgreSQL checkpointer data is thread-scoped; Store data is cross-thread application data. Use separate namespaces for private memory and shared facts.

Hazelcast may be used for locks, status cache or distributed rate limits. It cannot replace the checkpointer or approval/audit store. Arize and Dynatrace receive run/checkpoint latency and quality telemetry.

## Test matrix

- Reuse the same thread ID after pod restart.
- Verify Store namespaces cannot cross tenant/workspace.
- Test checkpoint pruning and backup restore.

## Detailed implementation

Separate PostgreSQL checkpointer, Store, external tool DB and RAG/vector DB. Use SQLite only for local development.

## Checkpointer and Store

- Checkpointer: thread-scoped state, pause/resume and replay.
- Store: approved cross-thread facts/preferences.
- External DB: tool data using read-only or transactional identity.

## Azure

Use Azure PostgreSQL for production checkpointer/Store or approved managed alternatives. Use Azure managed identity/workload identity and secret refs.

## Arize and Dynatrace

Arize evaluates whether memory/retrieval state improves output. Dynatrace monitors checkpointer latency, pool, lock, DB health and pod saturation.

## Hazelcast

Use Hazelcast only for bounded approved cache data. Never use it as checkpoint, authorization or audit storage.

## Acceptance
- Thread ID is stable and workspace isolated.
- Pod restart resumes approved checkpoint.
- Store namespace cannot leak private facts.
