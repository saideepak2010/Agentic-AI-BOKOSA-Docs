---
title: LangGraph Workflow - MCP
permalink: /Topic-Labs/Agentic-AI/LangGraph/Workflows/MCP/
parent: /Topic-Labs/Agentic-AI/LangGraph/Workflows/
---
# LangGraph Workflow - MCP

## Documents

- [MCP Concepts and Architecture](01-MCP-Concepts.md)
- [Building an MCP Server](02-Building-an-MCP-Server.md)
- [Consuming MCP Tools](03-Consuming-MCP-Tools.md)
- [MCP Authentication and Authorization](04-MCP-Authentication-and-Authorization.md)
- [MCP Lifecycle and Paused Runs](05-MCP-Lifecycle-and-Paused-Runs.md)

## Detailed implementation
Register MCP server/tool in workflow spec. MCP discovery is not authorization.

### Azure/Entra/OBO
Use Entra OIDC/OBO/workload/service identity for Azure/MCP calls.

### HITL
Place write/admin MCP calls after interrupt. Resume with original thread/approval ID and recheck permission/state.

### Arize and Dynatrace
Arize evaluates tool choice/result. Dynatrace traces MCP server/tool latency and failures.

### Hazelcast
Cache MCP capability/server-health metadata only. Never cache OAuth or authorization decisions.

## Acceptance checks
- MCP owner approval is environment-specific.
- Interrupt replay is stable.
- Write MCP tool executes once.
