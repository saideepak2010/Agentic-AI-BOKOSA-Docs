---
title: Agno RAG Agent - Workspace and Lifecycle
permalink: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/Workspace-and-Lifecycle/
parent: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/
---
# Agno RAG Agent - Workspace and Lifecycle

## Documents

- [Agno RAG-Agent - Workspace and Lifecycle- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno RAG-Agent - Workspace and Lifecycle- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno RAG-Agent - Workspace and Lifecycle- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno RAG-Agent - Workspace and Lifecycle- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Store RAG profile as an immutable revision.
2. Bind source registry, chunking, embedding and reranker profiles.
3. Validate ACL and source allowlists.
4. Publish to dev/test/prod separately.
5. Reindex and switch index pointer atomically.
6. Deprecate or rollback the RAG profile with audit reason.

## Detailed lifecycle

Version RAG profile, source registry, chunking, embedding, index and reranker revisions as one approved bundle or linked immutable revisions. Promotion revalidates Azure AI Search/Blob/Foundry, SharePoint/Git source ACL and MCP approvals.

Arize gates retrieval/groundedness/citation quality. Dynatrace gates index latency and availability. Hazelcast cache namespaces must be invalidated or switched atomically with the index pointer.

## Detailed implementation

Store RAG profile as an immutable revision linked to source registry, chunking, embedding, vector index, reranker and publication state.

## Environment promotion

Revalidate SharePoint/Git/Azure source allowlist, Entra group mapping, database/identity refs, index ACL and secret refs for dev/test/prod.

## Arize and Dynatrace

Require Arize retrieval/quality gates before publication. Dynatrace verifies index/search health and rollout SLOs.

## Hazelcast

Invalidate RAG capability/candidate/source cache entries after profile, ACL, source or index change.

## Acceptance checks

- Profile `(artifact_id, version)` is unique.
- Embedding model change triggers reindex/evaluation.
- Rollback restores profile and index pair.
- Publication is atomically scoped to environment.
