---
title: LangGraph RAG Agent - Workspace and Lifecycle
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/Workspace-and-Lifecycle/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - Workspace and Lifecycle

## Documents

- [LangGraph RAG-Agent - Workspace and Lifecycle- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph RAG-Agent - Workspace and Lifecycle- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph RAG-Agent - Workspace and Lifecycle- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph RAG-Agent - Workspace and Lifecycle- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Version RAG profile and graph spec together or via linked revisions.
2. Bind source registry, ACL, embeddings, index and reranker.
3. Validate and evaluate before publication.
4. Switch index pointers atomically per environment.
5. Rollback graph/profile/index revision set.
6. Preserve reindex and approval evidence.

## Detailed lifecycle

Link RAG StateGraph revision, RAG profile, source ACL, chunking, embedding, vector index and reranker revision. Promotion revalidates Azure/SharePoint/Git source approvals and index permissions.

Arize gates retrieval/grounding/citation quality. Dynatrace gates index/vector/MCP latency. Hazelcast cache namespaces switch with index/profile revision.

## Detailed implementation

Version RAG profile and graph spec together or via linked immutable revisions. Store source registry, chunking, embedding, vector index, reranker and ACL profile.

## Azure/federation

Revalidate Entra group mapping, Azure AI Search/Blob/Foundry/PostgreSQL identities, Key Vault refs and source allowlist per environment promotion.

## Arize and Dynatrace

Require Arize retrieval/quality gates and Dynatrace rollout health before publishing. Rollback thresholds are explicit.

## Hazelcast

Invalidate RAG profile/source/index/candidate cache entries after profile, ACL, source or index change.

## Acceptance
- Published graph uses approved RAG profile/index pair.
- Embedding change triggers reindex/evaluation.
- Rollback is immutable and auditable.
