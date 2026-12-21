---
title: LangGraph RAG Agent - Observability and Reliability
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/Observability-and-Reliability/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - Observability and Reliability

## Documents

- [LangGraph RAG-Agent - Observability and Reliability- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph RAG-Agent - Observability and Reliability- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph RAG-Agent - Observability and Reliability- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph RAG-Agent - Observability and Reliability- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## RAG trace model

Trace StateGraph revision, thread/run, query rewrite, source/ACL filter, vector/lexical retrieval, merge, rerank, sufficiency predicate, generation and citation verification.

## Arize

Evaluate retrieval recall/MRR/nDCG, groundedness, citation correctness, unsupported claim rate and abstention quality. Attach RAG profile, embedding, index and reranker revisions.

## Dynatrace

Monitor checkpoint DB, Store, vector database, reranker, MCP/A2A, model and pod latency. Alert on high retrieval latency, low recall or ACL denial spikes.

## Hazelcast

Hazelcast may cache authorized source metadata or rerank candidates. Use tenant/workspace/document/ACL keys and short TTL. It cannot replace the source-of-truth vector/index/ACL service.

## Reliability

- Bound candidate/final passage counts.
- Set retrieval/reranker/generation timeouts.
- Fall back only to already authorized candidates.
- Limit query refinement to a fixed retry count.

## Acceptance checks

- Each passage has source/hash/ACL trace evidence.
- Arize and Dynatrace correlate by run ID.
- Hazelcast invalidation and cache key tests pass.
- Private retrieved text is masked.
