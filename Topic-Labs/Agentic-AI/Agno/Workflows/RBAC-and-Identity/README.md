---
title: Agno Workflow - RBAC and Identity
permalink: /Topic-Labs/Agentic-AI/Agno/Workflows/RBAC-and-Identity/
parent: /Topic-Labs/Agentic-AI/Agno/Workflows/
---
# Agno Workflow - RBAC and Identity

## Documents

- [Agno Workflows - RBAC and Identity- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Workflows - RBAC and Identity- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Workflows - RBAC and Identity- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Workflows - RBAC and Identity- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation

Resolve caller/workspace/environment before graph/workflow start and recheck before every protected step/tool/write.

## Azure/Entra/OBO

Map Entra groups to workspace roles. Use OBO for user-bound MCP/A2A/Azure calls and separate service accounts for automation.

## Approval

Approval is server-side evidence bound to user, role, workflow revision, tool/action and environment.

## Arize and Dynatrace

Arize evaluates policy outcome quality. Dynatrace traces authorization denials, identity dependency latency and revocation health.

## Hazelcast

Cache non-sensitive role/capability metadata for short TTL and invalidate on membership/spec/tool changes. Revalidate at protected boundaries.

## Acceptance
- Workflow cannot escalate caller privileges.
- Revoked approver cannot resume/write.
- OBO cannot widen audience/scope.
