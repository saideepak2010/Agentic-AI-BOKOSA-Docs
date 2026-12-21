---
title: Agno RAG Agent - Docker and Kubernetes
permalink: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/Docker-Kubernetes-and-Agents/
parent: /Topic-Labs/Agentic-AI/Agno/RAG-Agent/
---
# Agno RAG Agent - Docker and Kubernetes

## Documents

- [Agno RAG-Agent - Docker Kubernetes and Agents- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno RAG-Agent - Docker Kubernetes and Agents- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno RAG-Agent - Docker Kubernetes and Agents- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno RAG-Agent - Docker Kubernetes and Agents- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Deploy ingestion, retrieval, agent and worker components separately.
2. Mount secret references and restricted service identities.
3. Network-policy vector DB, MCP, model and source access.
4. Configure probes and resource limits.
5. Persist vector and metadata stores outside pods.
6. Restart agent pods and verify no reindex loss.

## Detailed implementation

Deploy ingestion, parser/OCR, embedding/indexing, retrieval, reranker and agent runtime separately where scale requires. Use non-root pods and approved Azure/container identities.

## Network and storage

Default deny egress. Allow only source, Azure AI Search/vector DB, metadata DB, MCP, model and observability endpoints. Persist vector/content stores outside ephemeral pods.

## Azure

Use Azure Workload Identity/managed identity for Azure AI Search, Blob, Foundry and PostgreSQL. Store credentials in Azure Key Vault or approved secret system.

## Arize and Dynatrace

Arize receives retrieval/evaluation traces. Dynatrace monitors ingestion/retrieval pod health, latency and dependency failures.

## Hazelcast

Hazelcast may provide bounded result/capability caching. Use Kubernetes configuration to run a separate cache cluster and invalidate by RAG/profile/source/ACL revision.

## Acceptance
- Pod restarts do not erase indexed data.
- Source and vector egress is restricted.
- Ingestion and retrieval workers have separate privileges.
- Pod restart preserves vector metadata and index pointer.
- Ingestion and retrieval pods have separate privileges.
- Cache keys include tenant/workspace.
