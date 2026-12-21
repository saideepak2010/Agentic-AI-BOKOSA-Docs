---
title: Agno RAG Agent - Databases
permalink: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/Databases/
parent: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/
---
# Agno RAG Agent - Databases

## Documents

- [Agno RAG-Agent - Databases- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno RAG-Agent - Databases- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno RAG-Agent - Databases- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno RAG-Agent - Databases- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Bind content metadata and processing status database.
2. Bind vector database separately.
3. Bind session/run database separately.
4. Bind approval/audit database.
5. Use environment-specific database refs.
6. Reindex and delete by tenant/document scope.

## Acceptance
- Chunk and vector versions are traceable.
- Tenant data cannot share an uncontrolled namespace.
- Database credentials come from secret references.

## Detailed database design

Keep content metadata, vector index, session/run, memory and approval/audit storage separate. Use environment-specific database IDs and read-only retrieval identities. Azure Database for PostgreSQL or PostgreSQL + pgvector is suitable for a small platform; Azure AI Search is suitable for managed hybrid/vector retrieval. Hazelcast can cache authorized candidate metadata but not private content or document ACL decisions.

Dynatrace monitors index/database latency and saturation. Arize records embedding/index/RAG profile and retrieval result context.

## Test matrix

- Reindex after embedding model change.
- Delete a source and verify vectors and metadata are removed.
- Test tenant/document ACL at database and application layers.
- Restore metadata and vector stores independently.

## Azure/PostgreSQL

Use PostgreSQL/Azure Database for PostgreSQL + pgvector for a smaller unified model, or Azure AI Search for managed vector/hybrid retrieval. Use Azure managed identity/workload identity.

## RAG bindings

```yaml
database_bindings:
  content_db_ref: dev-rag-content
  vector_db_ref: dev-rag-vector
  sessions_db_ref: dev-agno-rag-sessions
  audit_db_ref: dev-rag-audit
```

## Hazelcast

Cache authorized candidate/source metadata or rerank candidates only. Key by tenant/workspace/document/source/profile. Do not use cache entries to decide ACL.

## Arize and Dynatrace

Arize compares RAG profile/reindex quality. Dynatrace measures vector, metadata and reranker database latency, pool health and errors.

## Acceptance checks

- Vector dimensions match embedding profile.
- Reindex is atomic and rollbackable.
- Tenant/document ACL metadata is mandatory.
- Private content never appears in cache keys/values without policy.
