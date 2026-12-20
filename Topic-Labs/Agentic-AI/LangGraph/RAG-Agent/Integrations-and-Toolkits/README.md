---
title: LangGraph RAG Agent - Integrations and Toolkits
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/Integrations-and-Toolkits/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - Integrations and Toolkits

## Detailed implementation

Register parser/OCR, embedding, vector, lexical, reranker, MCP and A2A retrieval toolkits with owner, version, credential and risk metadata.

## External sources

- SharePoint: OBO/read-only source lookup.
- Git: pinned repository/branch/commit.
- Azure: AI Search/Blob/Foundry with managed identity/workload identity.

## Reliability

Set source, retrieval, reranker and generation timeouts. Retry only safe retrieval operations. Reindex is a controlled separate step.

## Arize and Dynatrace

Arize compares RAG profile quality. Dynatrace measures source/vector/reranker latency and cost.

## Hazelcast

Cache only authorized source/candidate metadata with short TTL and invalidation on profile/ACL/source change.

## Acceptance
- Toolkit credentials are environment-specific.
- Reranker only sees authorized candidates.
- Reindex/evaluation gates precede profile publication.
