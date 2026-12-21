---
title: LangGraph Workflow - RBAC and Identity
permalink: /Topic-Labs/Agentic-AI/LangGraph/Workflows/RBAC-and-Identity/
parent: /Topic-Labs/Agentic-AI/LangGraph/Workflows/
---
# LangGraph Workflow - RBAC and Identity

## Documents

- [LangGraph Workflows - RBAC and Identity- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Workflows - RBAC and Identity- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Workflows - RBAC and Identity- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Workflows - RBAC and Identity- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation
Resolve caller/workspace role before graph invocation and recheck before protected nodes/writes.

### Azure/Entra/OBO
Map Entra groups to workspace roles. Use OBO/workload identity for Azure/MCP/A2A calls.

### Approval
Bind approval to user/role/workflow revision/action/environment and recheck after interrupt resume.

### Arize and Dynatrace
Arize evaluates policy outcome quality. Dynatrace traces authorization denials and identity dependency latency.

### Hazelcast
Cache only non-sensitive role/capability metadata and invalidate on membership/spec/tool change.

## Acceptance checks
- Workflow cannot escalate caller privileges.
- Revoked approver cannot resume/write.
- OBO cannot widen audience/scope.
