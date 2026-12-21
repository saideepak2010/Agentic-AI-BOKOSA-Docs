---
title: LangGraph Normal Agent - Observability and Reliability
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Observability-and-Reliability/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - Observability and Reliability

## Documents

- [LangGraph Normal-Agent - Observability and Reliability- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Normal-Agent - Observability and Reliability- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Normal-Agent - Observability and Reliability- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Normal-Agent - Observability and Reliability- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Trace model

Trace graph revision, thread/run, node, edge predicate, interrupt, MCP/A2A call, database call, model call and approval result.

## Arize

Export approved run/evaluation data for groundedness, response quality, tool correctness and citation accuracy. Attach LangGraph graph/state schema revision and model/prompt revision. Mask private state and prompt text.

## Dynatrace

Monitor graph runtime pod health, node latency, checkpoint DB, Store, MCP/A2A/database dependencies, token/cost and approval wait time.

## Hazelcast

Use Hazelcast for short-lived, tenant/workspace-aware cache entries only. Never make it the source of truth for checkpoint state, authorization or audit.

```text
Key = tenant + workspace + graph_revision + data_type + id
TTL = short and invalidated on RBAC/spec/source changes
```

## Reliability

- Re-run only with the same thread ID for pause/resume.
- Place side effects after interrupt.
- Use idempotency keys and external-state rechecks.
- Limit loop depth and conditional routes.

## Acceptance checks

- Trace contains graph/thread/run/node/revision.
- Arize/Dynatrace correlate by run ID.
- Cache keys include tenant/workspace.
- Sensitive values are masked.
