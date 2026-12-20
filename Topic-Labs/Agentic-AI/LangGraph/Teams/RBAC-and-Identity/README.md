---
title: LangGraph Team - RBAC and Identity
permalink: /Topic-Labs/Agentic-AI/LangGraph/Teams/RBAC-and-Identity/
parent: /Topic-Labs/Agentic-AI/LangGraph/Teams/
---
# LangGraph Team - RBAC and Identity

## Detailed implementation

Resolve original caller/workspace role before supervisor execution and recheck member/tool permission inside subgraphs.

### Azure/Entra/OBO

Map Entra groups to workspace roles. Use OBO/workload identity for Azure/MCP/A2A calls.

### Permission intersection

Intersect caller role, team member role and target tool/MCP/A2A scope.

### Arize and Dynatrace

Arize evaluates policy/tool quality. Dynatrace traces authorization denials and identity dependency latency.

### Hazelcast

Cache only non-sensitive role/capability metadata for short TTL and invalidate on membership/spec change.

## Acceptance checks

- Member cannot inherit researcher-only permissions.
- Revoked approver cannot resume/write.
- OBO cannot widen subgraph scope.
