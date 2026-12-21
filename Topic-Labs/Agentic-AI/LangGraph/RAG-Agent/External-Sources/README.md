---
title: LangGraph RAG Agent - External Sources
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/External-Sources/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - External Sources

## Documents

- [LangGraph RAG-Agent - External Sources- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph RAG-Agent - External Sources- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph RAG-Agent - External Sources- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph RAG-Agent - External Sources- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## SharePoint
Use a retrieval node with site/library/tenant allowlist, OBO or managed identity and document ACL metadata.

## Git
Use a repository node pinned to repository/branch/commit. Preserve file path and commit provenance.

## Azure
Use Azure AI Search/Blob/Foundry per environment. Apply tenant/workspace/document filters before reranking/context.

## Detailed integration design

### SharePoint
Add a retrieval node with site/library/tenant allowlists and document ACL metadata.

### Git
Add a pinned repository/commit retrieval node. Preserve file path and source revision.

### Azure
Bind Azure AI Search/Blob/Foundry per environment and apply tenant/document filters before reranking. Use Arize for retrieval quality and Dynatrace for service/SLO metrics. Hazelcast may cache only authorized candidate metadata.

## Acceptance
- Source credentials are environment-specific secret refs.
- External evidence is untrusted and cited.
- Reindex is triggered when source/embedding profile changes.
