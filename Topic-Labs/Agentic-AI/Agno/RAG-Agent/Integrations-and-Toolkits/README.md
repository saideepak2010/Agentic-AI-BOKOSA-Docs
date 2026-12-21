---
title: Agno RAG Agent - Integrations and Toolkits
permalink: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/Integrations-and-Toolkits/
parent: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/
---
# Agno RAG Agent - Integrations and Toolkits

## Documents

- [Agno RAG-Agent - Integrations and Toolkits- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno RAG-Agent - Integrations and Toolkits- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno RAG-Agent - Integrations and Toolkits- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno RAG-Agent - Integrations and Toolkits- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Register OCR/parser, embedding, vector and reranker providers.
2. Pin model/provider versions.
3. Add Azure AI Search, pgvector or local retrieval adapters.
4. Add MCP retrieval tools only after owner approval.
5. Configure fallback on reranker timeout.
6. Record cost and latency per stage.

## Detailed implementation

Register parser/OCR, embedding, vector, lexical, reranker, MCP retrieval and external source toolkits with owner, version, credential and risk metadata.

## External sources

- SharePoint: OBO/read-only site/library identity and document ACL.
- Git: pinned repository/branch/commit and read-only identity.
- Azure: AI Search/Blob/Foundry with managed identity/workload identity.

## Reliability

Set source, parser, embedding, vector, reranker and generation timeouts. Retry only safe retrieval operations. Reindex separately from runtime promotion.

## Arize and Dynatrace

Arize evaluates source/rag quality. Dynatrace measures source/vector/reranker latency and cost.

## Hazelcast

Cache only authorized metadata/candidate data with short TTL and invalidation on profile/source/ACL changes.

## Acceptance
- Tool names and schemas are allowlisted.
- Embedding model change triggers reindex.
- Reranker timeout has a measured fallback.
- Credential refs are environment-specific.
- Toolkit write tools require separate approval.
- Source/embedding/profile changes trigger reindex/evaluation gates.
