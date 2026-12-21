---
title: LangGraph RAG Agent - RBAC and Identity
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/RBAC-and-Identity/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - RBAC and Identity

## Documents

- [LangGraph RAG-Agent - RBAC and Identity- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph RAG-Agent - RBAC and Identity- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph RAG-Agent - RBAC and Identity- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph RAG-Agent - RBAC and Identity- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation

Resolve caller/workspace identity outside graph state. Apply rag.query and source/document ACL before retrieval and again before rerank/context assembly.

## Azure/Entra/OBO

Use Entra groups for workspace roles and OBO/workload identity for SharePoint/Azure/MCP retrieval. Preserve original subject/audience/scope.

## Arize and Dynatrace

Arize detects retrieval quality/groundedness shifts. Dynatrace tracks authorization denials and identity dependency failures.

## Hazelcast

Cache non-sensitive resolved capability/ACL metadata with short TTL. Revalidate every retrieval request. Never cache final document authorization only.

## Acceptance
- Forbidden sources never enter candidates/rerank/context.
- Query permission does not grant index/delete permission.
- Revocation stops retrieval immediately.
