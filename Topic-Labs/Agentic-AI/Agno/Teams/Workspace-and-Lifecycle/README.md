---
title: Agno Team - Workspace and Lifecycle
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/Workspace-and-Lifecycle/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - Workspace and Lifecycle

## Documents

- [Agno Teams - Workspace and Lifecycle- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Teams - Workspace and Lifecycle- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Teams - Workspace and Lifecycle- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Teams - Workspace and Lifecycle- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Version team composition and member revisions together or link approved revisions.
2. Record team MCP/A2A/RAG/tool bindings.
3. Validate before publishing.
4. Publish to dev/test/prod separately.
5. Rollback team pointer to approved immutable revision set.
6. Preserve evidence and approval history.

## Detailed lifecycle

Version team composition and each member revision, MCP/A2A bindings, source identities, memory namespaces and HITL policy. Promotion revalidates Azure/SharePoint/Git credentials and enterprise group mapping.

Arize evaluates member/team quality; Dynatrace validates latency/dependencies. Hazelcast team metadata caches are invalidated on team/member revision promotion.

## Detailed implementation

Version team composition and member/prompt/tool/MCP/A2A/RAG revisions together or link approved immutable revisions.

### Azure/federation

Revalidate Entra groups, Azure endpoints/identities, Key Vault refs, databases/vector stores and MCP/A2A approvals per environment promotion.

### Arize and Dynatrace

Require Arize team-quality gates and Dynatrace rollout health. Set rollback thresholds.

### Hazelcast

Invalidate team/member/tool/source/role cache entries after publication, rollback or identity/source change.

## Acceptance checks

- Mixed member revisions require approved composition.
- Rollback restores an immutable compatible team set.
- Environment promotion revalidates bindings.
