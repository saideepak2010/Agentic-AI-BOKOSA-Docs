---
title: LangGraph Normal Agent - RBAC and Identity
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/RBAC-and-Identity/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - RBAC and Identity

## Documents

- [LangGraph Normal-Agent - RBAC and Identity- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Normal-Agent - RBAC and Identity- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Normal-Agent - RBAC and Identity- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Normal-Agent - RBAC and Identity- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation
Resolve caller/workspace role outside graph state before invocation and inside protected tool/approval nodes.

### Azure/Entra/OBO
Map Entra groups to workspace roles. Use OBO/workload identity for Azure/MCP/A2A calls.

### Arize and Dynatrace
Arize evaluates policy outcome quality. Dynatrace traces authorization denials and identity dependency latency.

### Hazelcast
Cache only non-sensitive role/capability metadata with short TTL. Invalidate on membership/spec/tool change.

## Acceptance checks
- Revocation stops pending graph continuation.
- OBO cannot widen audience/scope.
- Tool/database permissions remain separate.
