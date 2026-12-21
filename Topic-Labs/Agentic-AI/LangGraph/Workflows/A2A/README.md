---
title: LangGraph Workflow - A2A
permalink: /Topic-Labs/Agentic-AI/LangGraph/Workflows/A2A/
parent: /Topic-Labs/Agentic-AI/LangGraph/Workflows/
---
# LangGraph Workflow - A2A

## Documents

- [A2A Concepts and Agent Cards](01-A2A-Concepts-and-Agent-Cards.md)
- [A2A Task Lifecycle and Artifacts](02-Task-Lifecycle-and-Artifacts.md)
- [A2A Streaming and Events](03-Streaming-and-Events.md)
- [A2A Authentication and Trust](04-A2A-Authentication-and-Trust.md)

## Detailed implementation

Create one A2A task node and checkpoint task/artifact IDs. The workflow graph owns routing and approval. For Azure/SharePoint/Git sources, resolve source identity and ACL in graph state; remote output remains untrusted evidence.

### External identity
Use Entra OIDC/OBO or Azure workload identity. Preserve subject/audience/scope and environment.

### Arize and Dynatrace
Arize evaluates remote artifact quality and workflow groundedness. Dynatrace traces task latency, pod/dependency health and failures.

### Hazelcast
Cache only short-lived task/capability metadata. Key by tenant/workspace/workflow/thread/task/revision and invalidate on trust/spec change.

## Try it
1. Submit an approved remote task.
2. Pause and resume with the same thread ID.
3. Replay the terminal result.
4. Change endpoint/role and verify denial.

## Acceptance checks
- Remote task is tied to workflow revision.
- Artifact replay is deduplicated.
- No cache or remote card grants authorization.
