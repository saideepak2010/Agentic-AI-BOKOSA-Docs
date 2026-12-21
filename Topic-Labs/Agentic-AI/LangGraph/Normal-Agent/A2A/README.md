---
title: LangGraph Normal Agent - A2A
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/A2A/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - A2A

## Documents

- [A2A Concepts and Agent Cards](01-A2A-Concepts-and-Agent-Cards.md)
- [A2A Task Lifecycle and Artifacts](02-Task-Lifecycle-and-Artifacts.md)
- [A2A Streaming and Events](03-Streaming-and-Events.md)
- [A2A Authentication and Trust](04-A2A-Authentication-and-Trust.md)

## Detailed implementation
Wrap a remote A2A agent in a dedicated task node. Validate agent card, endpoint, caller, workspace, task and artifact before graph state update.

### External sources
ADK/A2A remote sources may include SharePoint, Git or Azure. Use tenant/site/repository/index allowlists and preserve source provenance.

### Azure/Entra
Use Entra OIDC/OBO/workload identity and Azure endpoint allowlists. Preserve original subject/audience/scope.

### Arize and Dynatrace
Arize evaluates remote artifact quality. Dynatrace traces remote task latency, dependencies and failures.

### Hazelcast
Cache only approved task/capability metadata. Key by tenant/workspace/thread/agent revision and invalidate on trust/spec change.

## Try it
1. Submit an approved remote task.
2. Replay terminal result.
3. Change endpoint/role and verify denial.

## Acceptance checks
- Remote card is allowlisted.
- Artifact cannot widen state authorization.
- Replay is deduplicated.
