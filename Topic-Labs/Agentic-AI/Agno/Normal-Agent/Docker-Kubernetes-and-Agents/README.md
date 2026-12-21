---
title: Agno Normal Agent - Docker and Kubernetes
permalink: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/Docker-Kubernetes-and-Agents/
parent: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/
---
# Agno Normal Agent - Docker and Kubernetes

## Documents

- [Agno Normal-Agent - Docker Kubernetes and Agents- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Normal-Agent - Docker Kubernetes and Agents- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Normal-Agent - Docker Kubernetes and Agents- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Normal-Agent - Docker Kubernetes and Agents- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Learning objective
Deploy a normal Agno agent as a secure, restartable workload in Kubernetes.

## Configuration steps
1. Build a pinned non-root container image.
2. Publish an SBOM and scan the image.
3. Configure a Deployment, Service and approved ingress.
4. Reference secrets rather than embedding credentials.
5. Restrict database/MCP/model egress with network policy.
6. Configure probes, resources, PDB and HPA.

## Detailed implementation

### Container

Use a pinned slim Python image, non-root user, read-only filesystem where possible and a non-secret environment. Publish an SBOM and scan each image. Use image digests for promotion.

### Pods

Separate API, worker/runtime and MCP gateway responsibilities. Use a Deployment, Service and approved Ingress/Gateway API. Set readiness/liveness probes, resource requests/limits, HPA and PDB.

### Azure Kubernetes

Use Azure Workload Identity or managed identity for approved Azure resources. Store credentials in Azure Key Vault or the approved secret system and reference them through Kubernetes secret objects or workload identity.

### Network

Default deny egress, allow only model, database, MCP, A2A and observability endpoints. Do not expose AgentOS/MCP to untrusted networks in development mode.

### Arize and Dynatrace

Export OTel spans through an approved collector. Dynatrace monitors pod, container, database and MCP health. Arize receives masked run/evaluation data.

### Hazelcast

Run Hazelcast outside the agent pod when shared cache scale is needed. Use tenant-aware keys and short TTL. It is not checkpoint, authorization or audit storage.

## Try it
1. Deploy API and runtime pods.
2. Run a normal agent in dev.
3. Restart the pod and verify durable session data.
4. Remove egress to MCP and verify a controlled failure.

## Acceptance checks
- Container runs as non-root.
- DB/MCP identities are environment-specific.
- Secret values are absent from ConfigMaps and logs.
- Restart does not lose published agent revision or session state.
- Container is non-root and image digest is pinned.
- Pod restart preserves external session/database state.
- Network policy denies unintended egress.
- Secrets are absent from ConfigMap/spec/prompt text.
