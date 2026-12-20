---
title: Agno Workflow - MCP
permalink: /Topic-Labs/Agentic-AI/Agno/Workflows/MCP/
parent: /Topic-Labs/Agentic-AI/Agno/Workflows/
---
# Agno Workflow - MCP

## Steps
1. Register server/tool binding per workflow step.
2. Obtain server owner and security approval.
3. Resolve OAuth/OBO audience and environment scope.
4. Validate argument schema and caller/workspace permissions.
5. Pause before write/admin tools.
6. Audit tool, arguments hash, result and approver.

## Detailed implementation

Register MCP server/tool in the workflow spec. MCP discovery is not authorization; validate caller/workspace/tool scope in the workflow step.

## Azure/Entra/OBO

Use Entra OIDC/OBO or workload/service identity for Azure/MCP calls. Preserve user subject and approved audience/scope.

## Tool contract

Use JSON schema, read/write/admin risk, timeout, retry/idempotency and HITL flag. Place write tools after approval.

## Arize and Dynatrace

Arize evaluates tool selection and result correctness. Dynatrace traces MCP server/tool latency and failures.

## Hazelcast

Cache server capability metadata only. Never cache OAuth tokens or authorization decisions.

## Acceptance
- MCP owner approval is environment-specific.
- Workflow interrupt rechecks permission.
- Replay does not repeat write tool.
