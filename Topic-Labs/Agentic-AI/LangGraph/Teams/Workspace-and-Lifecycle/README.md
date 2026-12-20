---
title: LangGraph Team - Workspace and Lifecycle
permalink: /Topic-Labs/Agentic-AI/LangGraph/Teams/Workspace-and-Lifecycle/
parent: /Topic-Labs/Agentic-AI/LangGraph/Teams/
---
# LangGraph Team - Workspace and Lifecycle

## Steps
1. Version supervisor graph and member subgraph revisions.
2. Record member MCP/A2A/database/tool bindings.
3. Validate and evaluate team composition.
4. Publish per environment.
5. Roll back compatible team revision set.
6. Preserve checkpoint compatibility evidence.

## Detailed lifecycle

Version supervisor graph, subgraph/member revisions, reducers, MCP/A2A/database refs and HITL policy. Promotion revalidates Azure/SharePoint/Git, secrets and OIDC/OBO scope.

Arize evaluates team/subgraph quality. Dynatrace checks subgraph/runtime/dependency health. Hazelcast team metadata cache must be revision/environment scoped.

## Detailed implementation

Version supervisor graph and member subgraph revisions. Link MCP/A2A/database/RAG/tool bindings to immutable revisions.

### Azure/federation

Revalidate Entra groups, Azure identities/endpoints, Key Vault refs and MCP/A2A/database/source bindings per environment.

### Arize and Dynatrace

Require Arize team quality gates and Dynatrace rollout health. Set rollback thresholds.

### Hazelcast

Invalidate team/subgraph/tool/source/role cache entries after publish, rollback or identity/source change.

## Acceptance checks

- Mixed subgraph revisions require approved composition.
- Environment promotion revalidates bindings.
- Rollback is immutable and checkpoint-compatible.
