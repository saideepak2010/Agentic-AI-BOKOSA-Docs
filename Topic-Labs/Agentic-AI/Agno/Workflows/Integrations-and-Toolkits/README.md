---
title: Agno Workflow - Integrations and Toolkits
permalink: /Topic-Labs/Agentic-AI/Agno/Workflows/Integrations-and-Toolkits/
parent: /Topic-Labs/Agentic-AI/Agno/Workflows/
---
# Agno Workflow - Integrations and Toolkits

## Detailed implementation

Assign toolkit versions to workflow steps. Separate read/write/admin credentials and register SharePoint, Git, Azure, MCP, A2A and database connectors.

## External sources

- SharePoint: OBO/read-only source lookup.
- Git: pinned repository/branch/commit and optional approved write identity.
- Azure: AI Search/Blob/Foundry/PostgreSQL/workload identity.

## Reliability

Set per-tool timeout/retry/circuit breaker and idempotency key. Route failure to retry, reject or DLQ.

## Arize and Dynatrace

Arize evaluates toolkit/tool-choice quality. Dynatrace measures latency/errors/cost/dependency health.

## Hazelcast

Cache approved read-only toolkit capability/source metadata. Never cache authorization or secret values.

## Acceptance
- Step cannot call unapproved toolkit.
- Write retry is replay-safe.
- Toolkit failure has controlled route.
