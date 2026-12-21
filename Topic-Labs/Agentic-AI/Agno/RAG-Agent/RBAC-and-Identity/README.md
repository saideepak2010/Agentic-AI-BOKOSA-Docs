---
title: Agno RAG Agent - RBAC and Identity
permalink: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/RBAC-and-Identity/
parent: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/
---
# Agno RAG Agent - RBAC and Identity

## Documents

- [Agno RAG-Agent - RBAC and Identity- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno RAG-Agent - RBAC and Identity- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno RAG-Agent - RBAC and Identity- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno RAG-Agent - RBAC and Identity- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation

Resolve Entra/OIDC caller identity and enterprise groups server-side. Map workspace roles to atomic `rag.query`, `rag.index`, source and document ACL permissions.

### Authorization flow

1. Resolve tenant/workspace.
2. Resolve caller role and source/document permissions.
3. Apply mandatory filters before vector/lexical retrieval.
4. Recheck ACL before reranking/context assembly.
5. Record denied sources and trace ID.

### Azure and OBO

Use OBO/delegated identity for SharePoint/Azure/MCP retrieval and managed/workload identity for indexing. Preserve original subject/audience/scope.

### Arize and Dynatrace

Arize detects cross-source quality/groundedness changes. Dynatrace tracks authorization denials, token/OBO dependency failures and retrieval latency.

### Hazelcast

Cache only short-lived resolved capability/ACL metadata. Revalidate at retrieval and invalidate on membership/source/spec change.

## Acceptance checks

- Forbidden sources never enter candidate/rerank/context stages.
- Query permission cannot grant index/delete permission.
- Role revocation stops retrieval immediately.
