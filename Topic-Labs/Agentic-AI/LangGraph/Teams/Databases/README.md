---
title: LangGraph Team - Databases
permalink: /Topic-Labs/Agentic-AI/LangGraph/Teams/Databases/
parent: /Topic-Labs/Agentic-AI/LangGraph/Teams/
---
# LangGraph Team - Databases

## Documents

- [LangGraph Teams - Databases- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Teams - Databases- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Teams - Databases- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Teams - Databases- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Bind PostgreSQL checkpointer to team threads.
2. Bind Store to authorized cross-thread facts.
3. Bind subgraph checkpoint namespace/schema.
4. Bind MCP/A2A audit database separately.
5. Bind external tool databases read-only where possible.
6. Set environment-specific database refs.

## Acceptance
- Subgraph state merge cannot expose private state.
- Checkpointer namespace is workspace/thread scoped.
- Shared Store namespace is authorized.

## Detailed database design

Bind PostgreSQL checkpointer per team thread, Store per shared fact namespace and subgraph checkpoint namespaces. Bind vector/external tool and audit databases separately. Hazelcast may cache authorized team status, never private subgraph state or approval decisions.

Arize/Dynatrace receive team/subgraph/database/run telemetry.

## Test matrix

- Parallel subgraphs merge only authorized evidence.
- Store namespace cannot cross tenant/workspace.
- Checkpoint restore remains consistent across subgraphs.

## Detailed implementation

Use PostgreSQL checkpointer for team/subgraph threads, Store for approved cross-thread facts and external DBs for tools. Separate audit and RAG/vector storage.

## Azure

Use Azure PostgreSQL or managed PostgreSQL and Azure AI Search/vector services with workload identity.

## State

Namespace subgraph checkpoints and Store entries by tenant/workspace/team/thread/user where required. Do not place private memory in shared Store.

## Arize and Dynatrace

Arize evaluates team evidence/member merge quality. Dynatrace monitors checkpointer, Store and database pool latency.

## Hazelcast

Hazelcast may cache approved shared lookup/capability data only. Never make it the source of truth for private state, checkpoint or authorization.

## Acceptance
- Subgraph checkpoints remain namespace isolated.
- Shared Store entries are authorized.
- Pod restart preserves thread state.
