---
title: LangGraph Normal-Agent - Observability and Reliability- Testing, Observability, and Operations
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Observability-and-Reliability/04-Testing-Observability-and-Operations/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Observability-and-Reliability/
---
# LangGraph Normal-Agent - Observability and Reliability: Testing, Observability, and Operations

## Test strategy
- Unit test configuration, schema, scope, and denial decisions.
- Integration test with isolated Azure, SharePoint, Git, database, MCP, or A2A dependencies.
- Run negative tests for missing identity, wrong tenant, stale source, malformed input, and partial failure.
- Verify repeatability and idempotency for write operations.

## Arize
Send spans for model calls, tool calls, retrieval, routing, and human decisions. Store evaluation datasets and score groundedness, relevance, safety, latency, and task success. Redact private fields and bind evaluation records to tenant and run identifiers.

## Dynatrace
Collect service dependencies, latency, errors, saturation, pod/node health, queue depth, and release/version signals. Correlate traces with agent run and tool identifiers. Create SLO alerts for availability, latency, error budget, and degraded retrieval or tool success.

## Hazelcast
Hazelcast may cache only bounded, non-authoritative data such as read results, capability metadata, or short-lived rate-limit counters. Use TTL, size, tenant, source, and revision keys. Never use Hazelcast as the source of truth for identity, RBAC, approvals, audit, or financial decisions.

## Security and lifecycle
Review secret rotation, dependency upgrades, backup and restore, incident escalation, evidence retention, and workspace decommissioning. Use signed releases and a documented rollback procedure.

## Acceptance checks
- Happy and failure paths pass automated tests.
- Unauthorized callers and tools are denied.
- Trace data omits secrets and sensitive payloads.
- Arize quality signals and Dynatrace SLOs are available.
- Hazelcast usage is bounded and explicitly non-authoritative.
