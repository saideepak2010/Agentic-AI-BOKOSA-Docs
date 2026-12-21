---
title: LangGraph Team - Agent Type and ADK Mapping
permalink: /Topic-Labs/Agentic-AI/LangGraph/Teams/Agent-Type-and-ADK/
parent: /Topic-Labs/Agentic-AI/LangGraph/Teams/
---
# LangGraph Team - Agent Type and ADK Mapping

## Documents

- [LangGraph Teams - Agent Type and ADK- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Teams - Agent Type and ADK- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Teams - Agent Type and ADK- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Teams - Agent Type and ADK- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation

### Agent type

This is a team of agents implemented as a supervisor/router StateGraph with subgraphs and reducers.

### ADK mapping

An ADK-style external agent is wrapped in a subgraph/task node. It is not a team permission provider.

1. Register agent card/endpoint.
2. Map capabilities to member tool allowlists.
3. Authenticate caller and remote agent.
4. Validate returned artifacts locally.
5. Merge through explicit reducer rules.

### Azure, Arize, Dynatrace and Hazelcast

Use Azure/Entra identity for external services. Arize evaluates delegation/artifact quality. Dynatrace traces subgraph/remote dependencies. Hazelcast caches approved capability metadata only.

## Acceptance checks

- ADK member cannot inherit supervisor permissions.
- Remote artifacts remain untrusted evidence.
- Parallel replay is deterministic.
