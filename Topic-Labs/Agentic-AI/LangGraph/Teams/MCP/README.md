---
title: LangGraph Team - MCP
permalink: /Topic-Labs/Agentic-AI/LangGraph/Teams/MCP/
parent: /Topic-Labs/Agentic-AI/LangGraph/Teams/
---
# LangGraph Team - MCP

## Documents

- [MCP Concepts and Architecture](01-MCP-Concepts.md)
- [Building an MCP Server](02-Building-an-MCP-Server.md)
- [Consuming MCP Tools](03-Consuming-MCP-Tools.md)
- [MCP Authentication and Authorization](04-MCP-Authentication-and-Authorization.md)
- [MCP Lifecycle and Paused Runs](05-MCP-Lifecycle-and-Paused-Runs.md)

## Detailed implementation

Register MCP servers/tools per member/subgraph. MCP discovery is not authorization.

### Configuration

1. Register endpoint/transport/OAuth-OBO/environment.
2. Allowlist tool names and schemas per member.
3. Validate arguments in tool nodes.
4. Recheck caller/member/workspace scope.
5. Interrupt before write/admin tools.
6. Resume parallel calls by interrupt/task ID.

### Azure/Entra

Use Entra OIDC/OBO/workload identity. Preserve original subject/audience/scope.

### Arize and Dynatrace

Arize evaluates member tool choice/result. Dynatrace traces MCP server/tool latency and failures.

### Hazelcast

Cache MCP capability/server-health metadata only. Never cache OAuth tokens or authorization decisions.

## Acceptance checks

- Member tool allowlists are role-specific.
- Parallel replay cannot duplicate writes.
- MCP revoke stops subgraph continuation.
