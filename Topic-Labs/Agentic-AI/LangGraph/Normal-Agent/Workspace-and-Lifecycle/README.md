---
title: LangGraph Normal Agent - Workspace and Lifecycle
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Workspace-and-Lifecycle/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - Workspace and Lifecycle

## Documents

- [LangGraph Normal-Agent - Workspace and Lifecycle- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Normal-Agent - Workspace and Lifecycle- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Normal-Agent - Workspace and Lifecycle- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Normal-Agent - Workspace and Lifecycle- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Store graph spec and StateGraph schema revision.
2. Validate tool, MCP/A2A, database and checkpointer refs.
3. Publish graph revision per environment.
4. Test checkpoint compatibility.
5. Promote and rollback through immutable pointers.
6. Preserve evaluation and approval evidence.

## Detailed implementation
Version graph, state schema, tools, MCP/A2A, checkpointer/Store, model and database refs. Publish per federated environment.

### Azure/federation
Revalidate Entra groups, Azure identities/endpoints, Key Vault refs, databases/vector stores and MCP/A2A approvals per promotion.

### Arize and Dynatrace
Require Arize quality gates and Dynatrace rollout health. Set rollback thresholds.

### Hazelcast
Invalidate graph/tool/spec/source/role cache entries after publish, rollback or identity/source change.

## Acceptance checks
- Graph revision and checkpoint schema are compatible.
- Promotion revalidates bindings.
- Rollback is immutable and auditable.
