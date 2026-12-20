---
title: Agno Team - RBAC and Identity
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/RBAC-and-Identity/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - RBAC and Identity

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
