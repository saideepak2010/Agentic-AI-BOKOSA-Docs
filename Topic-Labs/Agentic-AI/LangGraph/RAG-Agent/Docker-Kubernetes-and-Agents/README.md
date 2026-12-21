---
title: LangGraph RAG Agent - Docker and Kubernetes
permalink: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/Docker-Kubernetes-and-Agents/
parent: /Topic-Labs/Agentic-AI/LangGraph/RAG-Agent/
---
# LangGraph RAG Agent - Docker and Kubernetes

## Documents

- [LangGraph RAG-Agent - Docker Kubernetes and Agents- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph RAG-Agent - Docker Kubernetes and Agents- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph RAG-Agent - Docker Kubernetes and Agents- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph RAG-Agent - Docker Kubernetes and Agents- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation

Separate ingestion, parser/OCR, embedding/indexing, retrieval/rerank and graph runtime services. Persist checkpointer and vector/content stores outside ephemeral pods.

## Azure Kubernetes

Use Azure Workload Identity/managed identity for Azure AI Search, Blob, PostgreSQL and Key Vault. Apply network policy and approved ingress.

## Reliability

Configure probes, HPA/PDB, timeout and bounded retry. Test checkpoint resume, reindex and pod restart.

## Arize and Dynatrace

Arize receives retrieval/evaluation traces. Dynatrace monitors pod, checkpointer, vector, reranker and source latency.

## Hazelcast

Run separate cache cluster for authorized source/candidate metadata with tenant-aware keys and short TTL.

## Acceptance
- Graph thread resumes after pod restart.
- Vector/index is persistent and ACL-controlled.
- Cache and pod failure do not grant source access.
