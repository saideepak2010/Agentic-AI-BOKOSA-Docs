---
title: LangGraph Normal Agent - MCP
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/MCP/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - MCP

## Documents

- [MCP Concepts and Architecture](01-MCP-Concepts.md)
- [Building an MCP Server](02-Building-an-MCP-Server.md)
- [Consuming MCP Tools](03-Consuming-MCP-Tools.md)
- [MCP Authentication and Authorization](04-MCP-Authentication-and-Authorization.md)
- [MCP Lifecycle and Paused Runs](05-MCP-Lifecycle-and-Paused-Runs.md)

## Detailed implementation
Register MCP server/tool in graph tool allowlist. Tool nodes validate args, caller/workspace/tool scope and return typed observations.

### Azure/Entra/OBO
Use Entra OIDC/OBO/workload identity. Preserve subject/audience/scope and environment.

### Arize and Dynatrace
Arize evaluates tool selection/result. Dynatrace traces MCP server/tool latency and failures.

### Hazelcast
Cache MCP capability/server-health metadata only. Never cache OAuth or authorization decisions.

## Acceptance checks
- MCP discovery is not permission.
- Write tools require interrupt/HITL.
- Replay does not repeat write tool.
