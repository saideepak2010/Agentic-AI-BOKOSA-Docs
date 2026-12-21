---
title: Agno Workflow - A2A
permalink: /Topic-Labs/Agentic-AI/Agno/Workflows/A2A/
parent: /Topic-Labs/Agentic-AI/Agno/Workflows/
---
# Agno Workflow - A2A

## Documents

- [A2A Concepts and Agent Cards](01-A2A-Concepts-and-Agent-Cards.md)
- [A2A Task Lifecycle and Artifacts](02-Task-Lifecycle-and-Artifacts.md)
- [A2A Streaming and Events](03-Streaming-and-Events.md)
- [A2A Authentication and Trust](04-A2A-Authentication-and-Trust.md)

## Detailed implementation

Create a dedicated A2A task step after evidence/review. The workflow graph—not the remote agent—controls routing and side effects.

## Configuration
1. Allowlist remote agent card and endpoint.
2. Authenticate the task caller and remote agent.
3. Submit workflow/run/workspace/task context.
4. Persist task/artifact IDs.
5. Revalidate artifact schema and ACL.
6. Route by reviewed workflow predicate.

## Azure/Entra

Use Entra OIDC/OBO or workload identity for remote Azure/A2A services. Preserve original subject/audience and environment scope.

## Arize and Dynatrace

Arize evaluates workflow artifact quality and routing correctness. Dynatrace measures remote task latency/error/dependency health.

## Hazelcast

Cache only short-lived task capability/status metadata. Key by tenant/workspace/workflow/task/revision and never use cache for authorization.

## Acceptance
- Remote task is tied to workflow/run revision.
- Remote artifact is untrusted evidence.
- Task replay is deduplicated.
