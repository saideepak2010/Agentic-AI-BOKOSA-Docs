---
title: LangGraph Team - Docker and Kubernetes
permalink: /Topic-Labs/Agentic-AI/LangGraph/Teams/Docker-Kubernetes-and-Agents/
parent: /Topic-Labs/Agentic-AI/LangGraph/Teams/
---
# LangGraph Team - Docker and Kubernetes

## Documents

- [LangGraph Teams - Docker Kubernetes and Agents- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Teams - Docker Kubernetes and Agents- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Teams - Docker Kubernetes and Agents- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Teams - Docker Kubernetes and Agents- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation

Deploy supervisor/router and subgraph runtimes with separate resources and identities. Persist checkpointer/Store outside ephemeral pods.

## Azure Kubernetes

Use Azure Workload Identity/managed identity for Azure DB, AI Search, Key Vault and MCP/A2A endpoints. Apply network policy and approved ingress.

## Reliability

Configure PDB/HPA/resource limits, branch timeout and checkpoint retention. Test parallel branch and pod restart replay.

## Arize and Dynatrace

Arize evaluates team/subgraph quality. Dynatrace monitors pod, checkpoint DB, Store and dependency health.

## Hazelcast

Use a separate cache cluster for bounded team capability/read results. Key by tenant/workspace/team/subgraph/revision.

## Steps
1. Deploy supervisor and subgraph runtimes.
2. Persist checkpointer and Store externally.
3. Restrict MCP/A2A/database network egress.
4. Set separate resource limits per agent pod.
5. Configure secret refs, probes and HPA/PDB.
6. Test parallel branch replay after pod restart.

## Acceptance
- Parallel branch state resumes correctly.
- Private state cannot leak into pod logs/cache.
- Replay cannot duplicate side effects.
