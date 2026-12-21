---
title: LangGraph Team - A2A
permalink: /Topic-Labs/Agentic-AI/LangGraph/Teams/A2A/
parent: /Topic-Labs/Agentic-AI/LangGraph/Teams/
---
# LangGraph Team - A2A

## Documents

- [A2A Concepts and Agent Cards](01-A2A-Concepts-and-Agent-Cards.md)
- [A2A Task Lifecycle and Artifacts](02-Task-Lifecycle-and-Artifacts.md)
- [A2A Streaming and Events](03-Streaming-and-Events.md)
- [A2A Authentication and Trust](04-A2A-Authentication-and-Trust.md)

## Detailed implementation

Wrap remote A2A agents in subgraphs/task nodes. The supervisor graph owns routing, authorization and reducer merge policy.

### Configuration
1. Allowlist agent-card origin and endpoint.
2. Authenticate caller and remote agent.
3. Checkpoint task/artifact IDs.
4. Validate artifact schema, source and ACL.
5. Merge with explicit reducer and provenance.
6. Pair interrupt/task IDs for replay.

### Configuration sequence

1. Validate remote agent card and endpoint allowlist.
2. Authenticate the caller and remote agent with Entra OIDC/OBO or Azure workload identity.
3. Submit workspace/team/subgraph/thread/task IDs.
4. Persist task/artifact IDs in the team checkpoint.
5. Validate returned artifacts with schema, source, citation and ACL checks.
6. Merge using an explicit team reducer and preserve provenance.

### Azure/Entra
Use Entra OIDC/OBO or Azure workload identity for remote service access. Preserve the original subject/audience/scope.

### Arize and Dynatrace
Arize evaluates team routing, remote artifact quality and groundedness. Dynatrace traces remote task latency, subgraph dependencies and failures.

### Hazelcast
Cache only short-lived remote capability/task status metadata. Key by tenant/workspace/team/subgraph/task/revision and invalidate on trust/spec change.

## Acceptance checks
- Remote card discovery is not authorization.
- Remote artifacts cannot widen team permissions.
- Replay is deduplicated.
