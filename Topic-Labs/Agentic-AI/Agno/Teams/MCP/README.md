---
title: Agno Team - MCP
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/MCP/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - MCP

## Documents

- [MCP Concepts and Architecture](01-MCP-Concepts.md)
- [Building an MCP Server](02-Building-an-MCP-Server.md)
- [Consuming MCP Tools](03-Consuming-MCP-Tools.md)
- [MCP Authentication and Authorization](04-MCP-Authentication-and-Authorization.md)
- [MCP Lifecycle and Paused Runs](05-MCP-Lifecycle-and-Paused-Runs.md)

## Detailed implementation

Register MCP servers per team/workspace/environment and assign approved tools to member roles. Discovery is not authorization.

### Azure/Entra/OBO

Use Entra OIDC/OBO or workload/service identity for Azure/MCP calls. Preserve original subject/audience/scope.

### Tool contract

Validate JSON schema, read/write/admin risk, timeout, retry/idempotency and HITL flag.

### Arize and Dynatrace

Arize evaluates team tool selection and result correctness. Dynatrace traces MCP server/tool latency and failures.

### Hazelcast

Cache MCP capability/server-health metadata only. Never cache OAuth tokens or authorization decisions.

## Acceptance checks

- Member tool allowlists are role-specific.
- Write MCP tools require HITL.
- Revocation stops team tool calls.
