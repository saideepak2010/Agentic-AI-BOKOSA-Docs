---
title: Agno Team - A2A
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/A2A/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - A2A

## Documents

- [A2A Concepts and Agent Cards](01-A2A-Concepts-and-Agent-Cards.md)
- [A2A Task Lifecycle and Artifacts](02-Task-Lifecycle-and-Artifacts.md)
- [A2A Streaming and Events](03-Streaming-and-Events.md)
- [A2A Authentication and Trust](04-A2A-Authentication-and-Trust.md)

## Detailed implementation

Assign remote A2A agents to named team roles only after agent-card authentication and capability review. Store task, artifact, run, member and workspace IDs.

### Azure/Entra

Use Entra OIDC/OBO or Azure workload identity for remote tasks. Preserve original user subject and approved audience/scope.

### Team authorization

The remote task is allowed only if the original caller, team member and target agent capability all pass. Artifact output remains untrusted evidence.

### Arize and Dynatrace

Arize evaluates remote artifact quality and delegation correctness. Dynatrace traces task latency, dependency health and failures.

### Hazelcast

Cache short-lived remote capability/task status metadata. Key by tenant/workspace/team/member/task/revision and invalidate on trust/spec/role change.

## Acceptance checks

- Remote card discovery is not authorization.
- Artifact cannot widen team memory or permissions.
- Task and artifact replay is deduplicated.
