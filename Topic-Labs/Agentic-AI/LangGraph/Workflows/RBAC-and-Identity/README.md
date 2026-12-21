---
title: LangGraph Workflow - RBAC and Identity
permalink: /Topic-Labs/Agentic-AI/LangGraph/Workflows/RBAC-and-Identity/
parent: /Topic-Labs/Agentic-AI/LangGraph/Workflows/
---
# LangGraph Workflow - RBAC and Identity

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
