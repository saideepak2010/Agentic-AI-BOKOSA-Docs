---
title: Agno Normal Agent - Observability and Reliability
permalink: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/Observability-and-Reliability/
parent: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/
---
# Agno Normal Agent - Observability and Reliability

## Documents

- [Agno Normal-Agent - Observability and Reliability- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Normal-Agent - Observability and Reliability- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Normal-Agent - Observability and Reliability- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Normal-Agent - Observability and Reliability- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Learning objective
Trace and evaluate one normal Agno agent across model, tool, MCP/A2A, database and approval boundaries.

## Configuration steps
1. Generate run/trace/session IDs.
2. Record agent and spec revision.
3. Trace model, MCP, A2A and database spans.
4. Record input/output tokens and cost.
5. Record retries and security denials.
6. Export through OpenTelemetry/Dynatrace-approved collector.

## Detailed implementation

### Trace hierarchy

Create a trace for each workspace run: `workspace -> agent -> run -> model/tool/MCP/A2A/database -> approval`. Every span should carry the agent ID, artifact revision, environment, tenant/workspace ID and run ID. Never put raw credentials or private prompts into span attributes.

### Tracing and metrics

1. Create one run ID, trace ID and session ID at API entry.
2. Emit OpenTelemetry spans for model, tool, MCP, A2A, database and approval operations.
3. Add Agno agent ID, spec revision, workspace, environment and tenant attributes.
4. Export through an approved OTLP collector; restrict raw prompts and PII.
5. Send model-generation and groundedness/evaluation data to [Arize](https://arize.com/) for online traces and quality dashboards.
6. Send infrastructure, service, logs and AI signals to [Dynatrace](https://www.dynatrace.com/) for SLOs, cost, latency and dependency correlation.
7. Use Hazelcast only for approved short-lived cache/session acceleration; never as the authorization source or primary audit store.

### Arize

Use Arize for model and retrieval quality:

1. Export trace and span payloads through OpenTelemetry.
2. Add task, prompt, model response, citation and groundedness fields using approved telemetry semantics.
3. Create evaluators for relevance, groundedness, citation accuracy and refusal quality.
4. Compare revisions and embedding/RAG profiles.
5. Do not send PII or restricted retrieved text unless a masking policy explicitly allows it.

Arize should answer: Which agent revision and prompt produced this answer, what evidence was used, and why quality changed?

### Dynatrace

Use Dynatrace for infrastructure and runtime health:

- FastAPI/AgentOS latency and error rate.
- Agent pod CPU, memory, restarts and saturation.
- Database/MCP/A2A dependency latency.
- LLM model/provider latency and token/cost metrics.
- HITL queue wait and approval completion time.
- Service-level objective burn and deployment version.

Use trace correlation from the agent run through tool, MCP, database and approval boundaries.

### Hazelcast

Hazelcast is optional for bounded, tenant-aware caches. Cache only approved, non-secret lookup metadata or short-lived model/tool capability results. Never use it as the authorization or audit source of truth.

```text
cache_key = tenant_id + workspace_id + artifact_revision + record_type + record_id
TTL = short, tenant-aware and invalidated on role/spec/source changes
```

### Required metrics

- Request, model, tool and end-to-end latency.
- Input, output and cached token counts.
- Estimated cost and token budget usage.
- MCP/A2A call count and authorization denial count.
- HITL wait time and approval/rejection result.
- Retry, timeout, circuit-breaker and fallback count.
- Database/checkpointer availability and error rate.

## Reliability controls

- Set model, MCP, database and A2A timeouts.
- Separate transient retry from replay-safe/non-idempotent write handling.
- Use a circuit breaker for unavailable dependencies.
- Define DLQ/review behavior for failed jobs.
- Alert on a model quality drift, not only HTTP 5xx errors.

## Reliability flow

Use bounded retry for transient model/network failures. Revalidate workspace permission after a timeout or resume. Make database and external writes idempotent; never silently retry a non-idempotent action.

## Acceptance checks

- Every run has a trace ID and artifact revision.
- Arize and Dynatrace dashboards identify the same run using correlation IDs.
- Hazelcast cache misses and invalidation are visible.
- Private prompt/text/credentials are masked.
- Failure and retry behavior is tested.
