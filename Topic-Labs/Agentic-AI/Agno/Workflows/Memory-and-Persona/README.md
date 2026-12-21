---
title: Agno Workflow - Memory and Persona
permalink: /Topic-Labs/Agentic-AI/Agno/Workflows/Memory-and-Persona/
parent: /Topic-Labs/Agentic-AI/Agno/Workflows/
---
# Agno Workflow - Memory and Persona

## Documents

- [Agno Workflows - Memory and Persona- Architecture and Boundaries](01-Architecture-and-Boundaries.md)
- [Agno Workflows - Memory and Persona- Implementation Playbook](02-Implementation-Playbook.md)
- [Agno Workflows - Memory and Persona- Azure, SharePoint, Git, and External Systems](03-Enterprise-Integrations.md)
- [Agno Workflows - Memory and Persona- Testing, Observability, and Operations](04-Testing-Observability-and-Operations.md)

## Detailed implementation

Store persona, goals and step skill instructions in reviewed workflow revision. Memory is not authorization or routing policy.

## Memory scopes

- Thread/session state.
- User preferences.
- Shared workflow namespace.
- External evidence as separately provenance-tagged data.

## Azure/database

Persist in Azure PostgreSQL or approved AgentOS storage with environment-specific credentials and retention.

## Arize and Dynatrace

Arize evaluates whether memory improves outcome and leaks private facts. Dynatrace tracks memory-store latency/errors.

## Hazelcast

Cache short-lived approved workflow facts/metadata with tenant/workspace/namespace keys and TTL. Do not cache private memory or authorization.

## Acceptance
- Memory cannot bypass workflow conditions.
- Shared memory is explicitly authorized.
- Persona/skill revisions are traceable.
