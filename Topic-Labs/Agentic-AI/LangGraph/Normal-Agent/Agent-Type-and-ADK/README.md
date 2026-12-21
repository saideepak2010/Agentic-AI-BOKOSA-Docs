---
title: LangGraph Normal Agent - Agent Type and ADK Mapping
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Agent-Type-and-ADK/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - Agent Type and ADK Mapping

## Documents

- [LangGraph Normal-Agent - Agent Type and ADK- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [LangGraph Normal-Agent - Agent Type and ADK- Implementation Playbook](02-Implementation-Playbook.md)
- [LangGraph Normal-Agent - Agent Type and ADK- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [LangGraph Normal-Agent - Agent Type and ADK- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Agent type

This is a **normal LangGraph agent**: one StateGraph, typed state, explicit nodes and one response.

## ADK mapping

An ADK-style external agent is wrapped behind a tool/task node. It is not a permission provider or graph authority.

### Azure/SharePoint/Git

Bind external source identities and source ACL per environment. Preserve URL/path/commit/site/document provenance.

### Arize and Dynatrace

Arize evaluates remote agent output/groundedness. Dynatrace traces graph/node/remote task latency and errors.

### Hazelcast

Cache approved capability metadata only; never cache authorization, private state or secret values.

## Acceptance checks

- ADK and graph revisions are traceable.
- Remote output is validated before state update.
- External card discovery is not authorization.
