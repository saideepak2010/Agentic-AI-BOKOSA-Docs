---
title: LangGraph Normal Agent - Docker and Kubernetes
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Docker-Kubernetes-and-Agents/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - Docker and Kubernetes

## Documents

- [LangGraph Normal-Agent - Docker Kubernetes and Agents- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Normal-Agent - Docker Kubernetes and Agents- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Normal-Agent - Docker Kubernetes and Agents- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Normal-Agent - Docker Kubernetes and Agents- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Containerize runtime as non-root.
2. Separate API, worker and graph runtime pods.
3. Configure PostgreSQL outside ephemeral pod storage.
4. Mount secret references, not secret values.
5. Restrict database/MCP/model egress.
6. Configure probes, HPA/PDB and network policy.

## Detailed implementation

Containerize API/runtime/worker separately where appropriate. Use non-root images, pinned dependencies and SBOM. Persist checkpointer and Store outside pods.

## Azure Kubernetes

Use Azure Workload Identity/managed identity for PostgreSQL, Azure AI Search, Key Vault and MCP/A2A endpoints. Apply network policy and approved ingress.

## Reliability

Configure readiness/liveness, resource limits, HPA/PDB and graceful shutdown. Test checkpoint resume after pod restart.

## Arize and Dynatrace

Arize receives run/evaluation data. Dynatrace monitors node latency, checkpoint DB, pod health and dependencies.

## Hazelcast

Use Hazelcast for external bounded cache only. Include tenant/workspace/thread/graph revision in key and invalidate on role/spec/source changes.

## Acceptance
- Thread resume works after runtime restart.
- Secrets are absent from ConfigMap/spec/prompt.
- Network policy restricts database/MCP/A2A egress.
