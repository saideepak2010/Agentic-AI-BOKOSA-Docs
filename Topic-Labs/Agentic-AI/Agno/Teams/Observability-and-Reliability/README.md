---
title: Agno Team - Observability and Reliability
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/Observability-and-Reliability/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - Observability and Reliability

## Documents

- [Agno Teams - Observability and Reliability- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Teams - Observability and Reliability- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Teams - Observability and Reliability- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Teams - Observability and Reliability- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Trace model

Create one team run trace and child spans for member runs, routing/delegation, MCP/A2A calls, tools and HITL decisions. Record team revision and each member revision.

## Detailed implementation

Trace team run, member runs, routing/delegation, MCP/A2A, tools, HITL and write outcome.

### Arize

Evaluate delegation correctness, evidence quality, reviewer correctness, groundedness and team answer quality. Attach team/member/prompt/revision IDs.

### Dynatrace

Monitor team/member pod health, queue depth, database/MCP/A2A dependencies, token/cost and approval wait.

### Hazelcast

Export cache hit/miss, invalidation and key-scope metrics. Never infer authorization from cache state.

## Reliability

- Bound delegation depth and member count.
- Detect routing loops.
- Timeout slow members.
- Add retry only for safe read operations.
- Reconcile approval and replay state before writes.

## Acceptance checks

- Team and member traces share a correlation ID.
- Arize/Dynatrace identify the same revision/run.
- Private memory/output is masked.
- Replayed writes do not duplicate side effects.
