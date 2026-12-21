---
title: Agno Normal Agent - Agent Type and ADK Mapping
permalink: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/Agent-Type-and-ADK/
parent: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/
---
# Agno Normal Agent - Agent Type and ADK Mapping

## Documents

- [Agno Normal-Agent - Agent Type and ADK- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Normal-Agent - Agent Type and ADK- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Normal-Agent - Agent Type and ADK- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Normal-Agent - Agent Type and ADK- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Agent type

Use a **normal Agno agent** when one component owns instructions, tools, memory and one response. Do not use a team or workflow when no delegation or durable control state is required.

## ADK mapping

ADK can refer to an agent development kit or framework adapter. It is not a permission system or an Agno runtime replacement. Map it as an external agent implementation only when interoperability is required.

| Concept | Agno normal agent | ADK-style external agent |
|---|---|---|
| Identity | Agent ID and revision | Agent card and caller identity |
| Instructions | Agno agent instructions | External system prompt/config |
| Tools | Agno tools/MCP | External tool registry |
| Memory | Agno session/memory/db | External session or memory adapter |
| Authorization | Application/RBAC/MCP scopes | Must map to workspace identity |

## Configuration steps

1. Create the normal agent as an immutable Agno component revision.
2. If connecting an ADK-style agent, pin its agent card or endpoint.
3. Authenticate the ADK caller and the workspace tenant.
4. Map ADK capabilities to the Agno tool allowlist.
5. Do not inherit ADK role claims without server-side validation.
6. Record remote task/artifact IDs and source provenance.

## Runtime implementation detail

Expose the Agno normal agent through AgentOS or MCP/A2A only after authentication and workspace authorization. If connecting Google ADK or another ADK-style agent, validate the remote agent card and task endpoint, map capabilities to reviewed Agno tools, and carry trace IDs across boundaries. ADK output remains untrusted evidence and may not grant tools, roles or database scope.

### Azure and observability

Use Azure identity/workload identity for external Azure resources. Export ADK/Agno spans to Arize and Dynatrace. Use Hazelcast only for bounded cache/session acceleration, not authorization or durable audit.

## Try it

1. Run a local normal agent.
2. Register a mock ADK agent card.
3. Call it through A2A or MCP.
4. Reject a card outside the allowlist.
5. Verify workspace, caller and tool permissions remain enforced.

## Acceptance checks

- ADK and Agno agent IDs are distinct and traceable.
- Agent-card discovery is not authorization.
- Model/framework version is recorded with the run.
- Remote agent output remains untrusted evidence.

## References

- [Agno agents](https://docs.agno.com/features/sdk/agents)
- [A2A specification](https://a2a-protocol.org/latest/specification/)
- [Google ADK](https://google.github.io/adk-docs/)

## Permalink

[Agent-Type-and-ADK](https://docs.agno.com/features/sdk/agents/normal-agent-and-adk-mapping)

## Parent Navigation

- [Agent Type and ADK Mapping](https://docs.agno.com/features/sdk/agents/)
- [Agno Normal Agent](https://docs.agno.com/features/sdk/agents/normal-agent/)
