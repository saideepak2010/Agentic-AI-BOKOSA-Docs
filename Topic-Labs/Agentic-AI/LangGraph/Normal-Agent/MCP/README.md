---
title: LangGraph Normal Agent - MCP
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/MCP/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - MCP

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
