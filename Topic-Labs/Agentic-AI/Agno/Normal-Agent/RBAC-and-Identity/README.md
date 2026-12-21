---
title: Agno Normal Agent - RBAC and Identity
permalink: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/RBAC-and-Identity/
parent: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/
---
# Agno Normal Agent - RBAC and Identity

## Documents

- [Agno Normal-Agent - RBAC and Identity- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Normal-Agent - RBAC and Identity- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Normal-Agent - RBAC and Identity- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Normal-Agent - RBAC and Identity- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Learning objective
Map authenticated users and service accounts to workspace roles for one normal agent.

## Configuration steps
1. Verify JWT/OIDC issuer, audience and expiry.
2. Resolve enterprise groups.
3. Map groups to Viewer/Editor/Operator/Integrator/Admin.
4. Resolve workspace tenant server-side.
5. Enforce read/run/publish/tool permissions.
6. Use separate service accounts for automation.

## Detailed implementation

### Authentication

Verify OIDC issuer, audience, signature and expiry. Resolve caller subject and enterprise groups server-side. Do not accept roles or workspace ownership from request body/prompt.

### Roles

Use atomic permissions such as workspace.read, run.execute, spec.publish, integration.configure, rag.query and approval.approve. Map enterprise groups to workspace roles.

### OBO and service accounts

Use OBO/delegated tokens for user-bound downstream calls. Use separate service accounts for scheduled or unattended operations. Preserve original subject and approved audience/scope.

### Azure and Entra

Map Entra groups/roles to workspace roles. Use managed identity/workload identity for Azure resources and separate MCP/database identities.

### Arize and Dynatrace

Arize records evaluation outcomes and model/tool identity. Dynatrace records authorization denials and identity/token dependency latency. Do not log raw tokens or PII.

### Hazelcast

Cache only resolved non-sensitive capability/role metadata for a short TTL. Revalidate at request/approval boundaries and invalidate on role or membership change.

## Try it
1. Run with Viewer and expect no execution.
2. Run with Operator and execute only published revision.
3. Run with Admin and verify membership controls.
4. Remove a group membership and retry.

## Acceptance checks
- Request body cannot supply roles/workspace ownership.
- Service accounts receive least privilege.
- Revocation takes effect at the next request.
- Role changes are audited.
- Viewer/Editor/Operator/Integrator/Admin matrices pass.
- OBO cannot widen audience/scope.
- Role revocation takes effect immediately.
- Service accounts cannot inherit user roles.
