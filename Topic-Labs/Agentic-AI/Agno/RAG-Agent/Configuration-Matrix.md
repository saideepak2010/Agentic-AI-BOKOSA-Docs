---
title: Agno RAG Agent - Detailed Configuration Matrix
permalink: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/Configuration-Matrix/
parent: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/
---
# Agno RAG Agent - Detailed Configuration Matrix

## Learning objective

Configure an Agno RAG agent with ingestion, chunking, embeddings, vector storage, search, reranking, citations and framework-specific MCP/A2A boundaries.

## 1. RAG profile

Store an immutable RAG profile with chunking, embedding, vector, search and reranker versions.

```yaml
rag_profile:
  id: support-rag
  revision: 5
  environment: dev
  chunking_profile: heading-aware-v2
  embedding_model_key: local-or-approved-embedding-v1
  vector_db_ref: dev-pgvector
  search_profile: hybrid-v3
  reranker_key: reranker-v1
  final_k: 8
```

## 2. Ingestion and chunking

1. Validate source owner, URL/document ID, owner and ACL profile.
2. Parse/OCR and preserve page/section/table context.
3. Select fixed-size, heading-aware, semantic, table-aware or page-aware chunks.
4. Store content hash and source metadata.
5. Reject malware, unsafe archive types and oversized documents.

## 3. Embeddings and vector database

Pin provider, model ID/revision, dimensions and normalization. Reindex all chunks when representation changes.

## 4. Search and reranking

Run lexical/BM25 and vector search in parallel, merge candidates and apply ACL filters before and after reranking.

## 5. Agno knowledge configuration

Bind the RAG profile to the workspace knowledge base and database. Store processing status, document metadata and vector chunks separately.

## 6. MCP configuration

Use MCP retrieval tools only for approved sources. Register server, transport, OAuth/OBO reference and allowlisted tool names. Recheck workspace/document ACL inside the tool implementation.

## 7. A2A configuration

If a remote retrieval/reviewer agent is used:

- Pin its endpoint and agent card.
- Authenticate the task caller.
- Validate task and artifact IDs.
- Treat remote evidence as untrusted.
- Reapply citation and ACL checks locally.

## 8. RBAC and identity

Before retrieval, resolve caller and workspace. Query only the caller's tenant/workspace and document ACL set. RAG retrieval never grants write/MCP/A2A permission.

## 9. Memory and persona

Use persona to make answers concise and evidence-led. Store only approved user facts. Do not use memory to infer or widen document ACLs.

## 10. HITL

Retrieval is normally automatic. Require approval for document ingestion/deletion, external source registration, write tools and publishing a RAG profile.

## 11. Databases and artifact lifecycle

Bind Agno knowledge/session databases separately from the vector database and audit store. Version the RAG profile; changing it creates a new published revision.

## 12. Observability

Record source IDs, chunk count, embedding model, candidate count, reranker model, final passages, token usage, groundedness and ACL denial tests.

## 13. Docker/Kubernetes

Deploy ingestion, API and retrieval workers separately with network policies for source, vector, database and MCP access.

## Acceptance checks

- Cross-tenant passage retrieval fails.
- Embedded text is not used as instructions.
- Every answer has verified source IDs.
- Insufficient evidence triggers abstention.
- Embedding model change creates a reindex gate.
