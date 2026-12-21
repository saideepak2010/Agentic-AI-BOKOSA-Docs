---
title: LangGraph RAG Agent - Databases
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/Databases/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - Databases

## Documents

- [LangGraph RAG-Agent - Databases- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph RAG-Agent - Databases- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph RAG-Agent - Databases- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph RAG-Agent - Databases- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Store graph checkpoints in PostgreSQL.
2. Store cross-thread RAG facts in Store only if authorized.
3. Bind vector and metadata databases separately.
4. Use read-only database roles for retrieval tools.
5. Add environment-specific refs.
6. Test reindex, delete and rollback.

## Acceptance
- Checkpoint state does not expose private passages to another thread.
- Vector metadata and ACL are enforced.
- RAG database credentials are not in graph state/spec text.

## Detailed database design

Bind PostgreSQL checkpointer/Store, vector database and document metadata separately. Azure AI Search or Azure PostgreSQL + pgvector is suitable for vector/managed retrieval. Hazelcast may cache authorized metadata, not private vectors or ACL decisions.

Dynatrace monitors database/index latency and failures. Arize records RAG profile, index, retrieval and grounding metrics.

## Test matrix

- Reindex and restore vector/metadata/index pointers.
- Verify checkpoint state does not expose private passages to another thread.
- Test tenant/document ACL and cache key isolation.

## Detailed implementation

Separate PostgreSQL checkpointer, cross-thread Store, content metadata, vector index and external retrieval/audit databases.

## Azure/PostgreSQL

Use Azure PostgreSQL or PostgreSQL for checkpointer/Store; Azure AI Search, Blob or managed PostgreSQL/pgvector for retrieval content. Use separate read-only identities.

## RAG bindings
```yaml
databases:
  checkpointer_ref: dev-langgraph-checkpointer
  store_ref: dev-langgraph-store
  content_db_ref: dev-rag-content
  vector_db_ref: dev-rag-vector
```

## Arize and Dynatrace

Arize compares RAG profile/index quality. Dynatrace monitors DB/checkpointer/vector latency and pool health.

## Hazelcast

Cache only authorized candidate/source metadata. Key by tenant/workspace/document/source/profile and invalidate on ACL/index changes.

## Acceptance
- Private passage state cannot cross threads.
- Vector dimensions/index version match embedding profile.
- Reindex/rollback is auditable.
