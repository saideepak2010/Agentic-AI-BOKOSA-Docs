---
title: Agno Team - Docker and Kubernetes
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/Docker-Kubernetes-and-Agents/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - Docker and Kubernetes

## Documents

- [Agno Teams - Docker Kubernetes and Agents- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Teams - Docker Kubernetes and Agents- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Teams - Docker Kubernetes and Agents- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Teams - Docker Kubernetes and Agents- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Deploy Team/AgentOS runtime and workers separately.
2. Define resource limits per member workload if isolated.
3. Restrict database/MCP/A2A network egress.
4. Use secret references and workload identities.
5. Persist team/session state outside pods.
6. Test restart and replay behavior.

## Detailed implementation

Deploy Team/AgentOS runtime, workers and member runtimes with separate resources and identities. Persist team/session state outside ephemeral pods.

## Azure Kubernetes

Use Azure Workload Identity/managed identity for Azure DB, AI Search, Blob and Key Vault. Apply network policy and secret references.

## Reliability

Use readiness/liveness, resource limits, PDB/HPA and retry/DLQ settings. Test pod restart, member timeout and replay behavior.

## Hazelcast

Use a separately deployed cache cluster for bounded team capability/read results. Use tenant/workspace/team keys and short TTL.

## Arize and Dynatrace

Arize evaluates team/member quality. Dynatrace monitors pod, database, MCP/A2A, queue and approval health.

## Acceptance
- Team state resumes after pod restart.
- Replay cannot duplicate member writes.
- Egress is limited to approved dependencies.
