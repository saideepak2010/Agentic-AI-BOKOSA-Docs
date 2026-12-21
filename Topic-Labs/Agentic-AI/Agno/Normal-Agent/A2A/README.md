---
title: Agno Normal Agent - A2A
permalink: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/A2A/
parent: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/
---
# Agno Normal Agent - A2A

## Documents

- [A2A Concepts and Agent Cards](01-A2A-Concepts-and-Agent-Cards.md)
- [A2A Task Lifecycle and Artifacts](02-Task-Lifecycle-and-Artifacts.md)
- [A2A Streaming and Events](03-Streaming-and-Events.md)
- [A2A Authentication and Trust](04-A2A-Authentication-and-Trust.md)

## Learning objective
Configure remote agent communication for a normal Agno agent without letting discovery or artifacts bypass authorization.

## Detailed implementation

### Agent card and trust

Pin the remote agent-card origin, endpoint, capabilities and authentication scheme. Reject redirect, unapproved domain or unsigned capability changes. Agent-card discovery never grants workspace or tool authorization.

### Task lifecycle

Create a task with workspace, agent revision, run and caller IDs. Persist task state and artifact IDs. Stream status, merge final artifact only through reviewed code and mark terminal states replay-safe.

### Azure and identity

Use Microsoft Entra OIDC/OBO or workload identity for remote service access. Preserve the original user subject and approved audience. Validate tenant, workspace, A2A endpoint and tool scopes independently.

### Arize and Dynatrace

Export task, artifact, remote latency and quality spans to Arize. Use Dynatrace for service dependencies, pod health and task backlog. Correlate with the local run and agent revision.

### Hazelcast

Cache only short-lived allowlisted agent-card metadata or task status. Include tenant/workspace/endpoint IDs in cache keys. Never use Hazelcast as the trust or authorization source.

## Configuration steps
1. Create an agent-card allowlist with endpoint and authentication scheme.
2. Validate the card origin and capability description.
3. Resolve the caller, tenant and workspace server-side.
4. Submit a task with workspace ID, agent revision and run ID.
5. Store task and artifact IDs; stream terminal states.
6. Validate returned artifacts against citations and size limits.

## Example
```yaml
a2a:
  remote_agent: document-reviewer
  endpoint_ref: secret:a2a/reviewer/dev/endpoint
  authentication_ref: secret:a2a/reviewer/dev/oauth
  allowed_artifacts: [text, citation]
```

## Try it
1. Call an approved remote agent.
2. Reject an unknown endpoint.
3. Submit the same task from two workspaces.
4. Verify cross-workspace task denial.

## Acceptance checks
- Agent card is allowlisted and authenticated.
- Task and artifact IDs are audited.
- Remote text is untrusted evidence.
- A2A response cannot widen workspace/RBAC permissions.

## References
- [A2A specification](https://a2a-protocol.org/latest/specification/)
