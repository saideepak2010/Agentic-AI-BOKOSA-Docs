---
title: Agno RAG Agent - External Sources
permalink: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/External-Sources/
parent: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/
---
# Agno RAG Agent - External Sources

## Documents

- [Agno RAG-Agent - External Sources- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno RAG-Agent - External Sources- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno RAG-Agent - External Sources- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno RAG-Agent - External Sources- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## SharePoint
Bind delegated/read-only identities, approved sites/libraries and document ACL metadata. Preserve source, owner, page/section and content hash.

## Git
Bind repository/branch/commit and read-only identity. Fetch allowlisted files and preserve path, commit SHA and author provenance.

## Azure
Bind Azure AI Search/Blob/Foundry resources per environment. Use managed identity/workload identity where possible and filter by tenant/workspace/document ACL.

```yaml
rag_sources:
  sharepoint_ref: secret:sharepoint/rag/dev
  git_repositories: [org/approved-docs]
  azure_search_ref: secret:azure/rag/dev
  embedding_profile_ref: approved-rag-profile-v5
```

## Detailed integration design

### Azure
Bind Azure AI Search/Blob/Foundry per RAG profile and environment. Pin index/embedding/reranker revisions and apply tenant/document filters before reranking.

### SharePoint
Ingest permitted sites/libraries through OBO or managed identity. Preserve document ID, owner, page/section, ACL and content hash.

### Git
Pin repository/commit. Use chunking metadata for file path and revision. Git write access remains excluded from retrieval-only agents.

### Observability and cache
Send source/ingestion/retrieval metrics to Dynatrace and groundedness/relevance to Arize. Hazelcast may cache only authorized source metadata or rerank candidates with tenant-aware keys.

## Acceptance
- Source credentials are environment-specific.
- External text is untrusted evidence.
- Candidate passages pass tenant and document ACL filters.
- Reindex is triggered when source or embedding representation changes.
