---
title: Agno RAG Agent - Observability and Reliability
permalink: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/Observability-and-Reliability/
parent: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/
---
# Agno RAG Agent - Observability and Reliability

## Documents

- [Agno RAG-Agent - Observability and Reliability- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno RAG-Agent - Observability and Reliability- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno RAG-Agent - Observability and Reliability- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno RAG-Agent - Observability and Reliability- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Trace ingestion, chunking, embedding and indexing.
2. Trace query, candidates, rerank and final passages.
3. Record source IDs and ACL decision.
4. Record groundedness/citation metrics.
5. Set retrieval and reranker timeout SLOs.
6. Export through OTel/Dynatrace-approved collector.

## Detailed implementation

### RAG telemetry

Record ingestion, parse/OCR, chunking, embedding, vector search, lexical search, fusion, reranking, context assembly and generation spans. Attach RAG profile revision, embedding model, vector index, candidate count, final passage count and source IDs.

Trace query rewrite, tenant/document ACL filtering, vector retrieval, lexical/BM25 retrieval, merge/deduplication, reranking, context assembly, generation and citation verification.

### Arize

Create retrieval and answer evaluations:

- Recall@k, MRR and nDCG.
- Precision at the final context size.
- Groundedness and citation accuracy.
- Unsupported claim rate.
- Refusal/abstention quality.
- Retrieval-vs-embedding-model/RAG-profile comparisons.

Attach RAG profile revision, embedding model, index version, reranker model and candidate/final passage counts. Store source IDs rather than private passage text by default.

### Dynatrace

Measure:

- Query rewrite, retrieval, reranker and generation latency.
- Vector store, lexical store and MCP dependency health.
- Token/cost metrics and pod saturation.
- Cache hit/miss and fallback rate.
- Cross-tenant denial and retrieval errors.

### Hazelcast

Cache only authorized retrieval metadata or short-lived reranker candidates. Include tenant/workspace/document ACL metadata in the key and invalidate when a source, role or ACL profile changes.

```text
Do not use Hazelcast to determine whether a user may retrieve a document.
Use the vector/index/ACL service as the source of truth.
```

### Reliability controls

Set bounded candidate/final passage counts, retrieval/reranker/generation timeouts and at-most-one query refinement retry. Route insufficient evidence to abstention.

## Acceptance checks

- Every passage is traceable to source, hash and ACL decision.
- Arize and Dynatrace reports can be correlated by run ID.
- Hazelcast cache keys are tenant/workspace aware.
- Private text is masked in exported telemetry.
- Reranker timeout fallback is visible and tested.
