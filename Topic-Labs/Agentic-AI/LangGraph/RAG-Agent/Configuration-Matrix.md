---
title: LangGraph RAG Agent - Detailed Configuration Matrix
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/Configuration-Matrix/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - Detailed Configuration Matrix

## Learning objective

Configure retrieval, reranking and grounded generation as an explicit LangGraph StateGraph with ACL, MCP/A2A and durability controls.

## 1. Graph stages

```text
validate input
  -> resolve tenant/workspace/source ACL
  -> rewrite query
  -> parallel vector and lexical retrieval
  -> merge/deduplicate
  -> recheck ACL
  -> rerank
  -> sufficiency gate
  -> generate
  -> verify citations
  -> return or abstain
```

## 2. State

Store candidate IDs, source IDs, embedding/RAG profile versions, reranker output and authorization status. Do not store raw credentials or private tokens in checkpoints.

## 3. Chunking and embeddings

Define heading-aware, fixed-size, semantic, table-aware or page-aware chunks. Pin embedding model, dimensions and index version. Reindex after model/template change.

## 4. Vector database and search

Apply mandatory tenant/workspace/document filters to vector and lexical stores. Merge with a documented fusion strategy and rerank only authorized candidates.

## 5. MCP/A2A retrieval

Allowlist MCP retrieval tools and A2A remote retrieval tasks. Reapply local ACL and citation validation to every result.

## 6. Memory and persona

Memory can personalize interaction but cannot determine ACL scope. Persona remains a style instruction.

## 7. RBAC/HITL

Retrieval requires read permission. Source ingestion, deletion or write tools require separate approval.

## 8. Persistence

Checkpoint thread state for retries/resume. Use Store only for authorized cross-thread RAG facts.

## 9. Observability

Trace query rewrite, retrieval counts, filter result, reranker version, source IDs, groundedness and retry count.

## 10. Docker/Kubernetes

Separate ingestion, retrieval and generation workers. Use network policies for vector DB, MCP and model egress. Keep checkpoint state outside the pod and mount secrets only through secret references.

## Acceptance checks

- One tenant cannot retrieve another tenant's passage.
- Insufficient evidence loops once or abstains.
- Reranking never widens ACL.
- Remote RAG evidence is validated and cited.
