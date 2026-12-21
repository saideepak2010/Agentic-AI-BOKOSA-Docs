---
title: Agno Team - RBAC and Identity
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/RBAC-and-Identity/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - RBAC and Identity

## Documents

- [Agno Teams - RBAC and Identity- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Teams - RBAC and Identity- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Teams - RBAC and Identity- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Teams - RBAC and Identity- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation

Resolve original caller/workspace role and intersect with team-run permission, member role and tool/MCP/A2A scope.

### Azure/Entra/OBO

Map Entra groups to workspace roles. Use OBO for user-bound downstream calls and separate service accounts for automation.

### Team boundaries

- Member A cannot inherit Member B permissions.
- Team run cannot exceed original caller permission.
- Write/approval tools require separate scope.

### Arize and Dynatrace

Arize evaluates policy/tool quality. Dynatrace traces authorization denials and identity dependency failures.

### Hazelcast

Cache only resolved role/capability metadata for short TTL and invalidate on membership/spec change.

## Acceptance checks

- OBO cannot widen audience/scope.
- Revocation stops pending team execution.
- Team service accounts use independent roles.
