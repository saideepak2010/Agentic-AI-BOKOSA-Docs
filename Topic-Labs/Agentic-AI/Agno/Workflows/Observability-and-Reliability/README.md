---
title: Agno Workflow - Observability and Reliability
permalink: /Topic-Labs/Agentic-AI/Agno/Workflows/Observability-and-Reliability/
parent: /Topic-Labs/Agentic-AI/Agno/Workflows/
---
# Agno Workflow - Observability and Reliability

## Documents

- [Agno Workflows - Observability and Reliability- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Workflows - Observability and Reliability- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Workflows - Observability and Reliability- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Workflows - Observability and Reliability- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Trace model

Trace workflow revision, run/session, step, condition decision, MCP/A2A call, database call, interrupt/approval, retry/DLQ state, token/cost and terminal status.

## Arize

Evaluate step quality and workflow outcomes:

- Evidence retrieval quality.
- Review/reconciliation correctness.
- Conditional route correctness.
- Citation/groundedness score.
- HITL outcome quality.
- Workflow revision and prompt drift.

Attach workflow and step revision IDs to evaluation datasets.

## Dynatrace

Monitor step latency, queue/worker health, pod saturation, dependency latency, approval wait, external side-effect status and cost.

## Hazelcast

Use Hazelcast only for bounded workflow metadata, capability or read-result caching. Use a key containing tenant/workspace/workflow revision. Invalidate on spec, role, source or MCP/tool changes.

## Reliability

- Set a maximum retry and loop count.
- Separate retryable read failures from write outcomes.
- Check external state before mutation.
- Store idempotency keys for writes.
- Route unrecoverable state to DLQ/review.

## Acceptance checks

- Workflow and step revisions appear in telemetry.
- Arize/Dynatrace correlate by run ID.
- Cache decisions never grant authorization.
- Replay and retry tests pass.
