---
title: LangGraph Workflow - Docker and Kubernetes
permalink: /Topic-Labs/Agentic-AI/LangGraph/Workflows/Docker-Kubernetes-and-Agents/
parent: /Topic-Labs/Agentic-AI/LangGraph/Workflows/
---
# LangGraph Workflow - Docker and Kubernetes

## Documents

- [LangGraph Workflows - Docker Kubernetes and Agents- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Workflows - Docker Kubernetes and Agents- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Workflows - Docker Kubernetes and Agents- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Workflows - Docker Kubernetes and Agents- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Steps
1. Deploy API, worker and LangGraph runtime separately.
2. Persist checkpointer outside ephemeral pods.
3. Restrict database/MCP/A2A/model egress.
4. Configure retry queue/DLQ and pod resources.
5. Add probes, PDB/HPA and network policy.
6. Test restart, resume and rollback.

## Detailed implementation
Use pinned non-root containers, separate API/worker/runtime pods and persistent checkpointer/queue databases. Use Azure Workload Identity/managed identity for Azure resources.

### Azure/Kubernetes
Configure Azure PostgreSQL, Key Vault, AI Search/Blob and private networking. Apply network policy and approved ingress/Gateway API.

### Arize and Dynatrace
Arize receives run/evaluation traces. Dynatrace monitors pod, queue, checkpoint DB, Azure dependency and rollout health.

### Hazelcast
Use separate Hazelcast cache cluster for bounded read metadata. Key by tenant/workspace/workflow/revision and invalidate on spec/role/source change.

## Acceptance checks
- Pod restart resumes workflow state.
- Write effects are replay-safe.
- Secrets are absent from ConfigMap/spec/log text.
