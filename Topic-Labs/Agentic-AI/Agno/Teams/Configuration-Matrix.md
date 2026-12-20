---
title: Agno Team - Detailed Configuration Matrix
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/Configuration-Matrix/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - Detailed Configuration Matrix

## Learning objective

Configure an Agno team of agents with roles, delegation, shared memory, MCP/A2A tools, RBAC, HITL, databases and observability.

## 1. Team model

Use a team when model-directed delegation is useful. Define each member's role, skills, tools and maximum delegation depth.

```yaml
team:
  id: research-review-team
  revision: 4
  leader: coordinator
  members:
    - researcher
    - reviewer
  max_delegations: 2
```

## 2. MCP configuration

Bind MCP servers to the team or individual members. Register only approved tools. A reviewer should not receive write tools only because a researcher can access them.

## 3. A2A configuration

A remote agent can receive a task from one team member. Store task/agent/endpoint IDs and verify capability cards before invoking. A task's result remains untrusted evidence.

## 4. RBAC and OBO

The team run executes with the original user's workspace permission. Per-member tool permissions are intersections of:

- Caller workspace permission.
- Team member role.
- Tool/MCP scope.
- Environment approval.

For OBO, preserve original user subject and audience.

## 5. Memory and persona

Use shared team memory only for workspace-approved facts. Keep private user memory user-scoped. Persona is presentation; it cannot widen evidence or tool scope.

## 6. Database and session configuration

Choose a team/session database, member run databases if needed, shared knowledge/vector DB and audit database. Reconcile run and session IDs for traceability.

## 7. Spec lifecycle

Version team composition, role instructions, member tools and MCP/A2A bindings as one approved artifact or linked immutable revisions.

## 8. HITL

Pause before write/admin tools or conflicting reviewer decisions. Record the approver, team revision, requested member, tool arguments hash and result.

## 9. Docker/Kubernetes

Deploy Team/AgentOS components with separate runtime resources, network policies and database credentials.

## 10. Observability

Trace leader delegation, member run IDs, MCP/A2A calls, evidence IDs, approval status, token usage and cost.

## Acceptance checks

- Reviewer cannot use researcher-only tools.
- Cross-member memory is authorized.
- MCP/A2A discovery does not grant permissions.
- Team replay does not duplicate write effects.
