---
title: Agno Workflow - Docker and Kubernetes
permalink: /Topic-Labs/Agentic-AI/Agno/Workflows/Docker-Kubernetes-and-Agents/
parent: /Topic-Labs/Agentic-AI/Agno/Workflows/
---
# Agno Workflow - Docker and Kubernetes

## Documents

- [Agno Workflows - Docker Kubernetes and Agents- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Workflows - Docker Kubernetes and Agents- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Workflows - Docker Kubernetes and Agents- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Workflows - Docker Kubernetes and Agents- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation

Separate API, queue/worker and workflow runtime pods. Persist workflow state/database outside ephemeral pod storage and use Argo CD for promotion.

## Azure Kubernetes

Use Azure Workload Identity/managed identity for Azure DB, Key Vault, AI Search and MCP/A2A endpoints. Set network policies and approved ingress.

## Reliability

Use retry, timeout, DLQ, PDB/HPA and resource limits. Test pod restart and external-write replay.

## Arize and Dynatrace

Arize evaluates workflow output/step quality. Dynatrace monitors worker queue, pod health, external dependencies and rollout health.

## Hazelcast

Use a separate cache cluster for bounded workflow metadata/read results. Key by tenant/workspace/workflow revision and invalidate after changes.

## Acceptance
- Workflow resumes after worker restart.
- Write effects remain replay-safe.
- Secret credentials are absent from pod/spec text.
