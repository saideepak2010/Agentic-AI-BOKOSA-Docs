---
title: Agno Workflow - Workspace and Lifecycle
permalink: /Topic-Labs/Agentic-AI/Agno/Workflows/Workspace-and-Lifecycle/
parent: /Topic-Labs/Agentic-AI/Agno/Workflows/
---
# Agno Workflow - Workspace and Lifecycle

## Documents

- [Agno Workflows - Workspace and Lifecycle- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Workflows - Workspace and Lifecycle- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Workflows - Workspace and Lifecycle- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Workflows - Workspace and Lifecycle- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Version workflow graph/spec and step configurations.
2. Record MCP/A2A/database/tool revisions.
3. Validate and evaluate before publication.
4. Publish per federated environment.
5. Rollback to approved workflow revision.
6. Preserve approval and evaluation evidence.

## Detailed lifecycle

Version workflow steps, conditions, MCP/A2A tools, database refs, source refs and approval policy. Promotion revalidates Azure, SharePoint, Git, secrets and OBO scopes.

Arize gates answer/RAG/guardrail quality. Dynatrace gates queue/runtime/dependency health. Hazelcast status/rate-limit keys must include revision/environment and be invalidated on promotion.

## Detailed implementation

Version workflow graph/step/model/tool/MCP/A2A/database/RAG revisions as immutable artifacts or approved linked revisions.

## Azure/federation

Revalidate Entra group mapping, Azure endpoints/identities, Key Vault refs, databases/vector stores and MCP/A2A approvals for each environment promotion.

## Arize and Dynatrace

Use Arize quality/evaluation gates and Dynatrace rollout health before publication. Require rollback thresholds.

## Hazelcast

Invalidate workflow/spec/tool/source/role cache entries after publish, rollback or identity/source changes.

## Acceptance
- Publication is atomic and audit-visible.
- Environment promotion revalidates bindings.
- Rollback restores an immutable compatible revision set.
