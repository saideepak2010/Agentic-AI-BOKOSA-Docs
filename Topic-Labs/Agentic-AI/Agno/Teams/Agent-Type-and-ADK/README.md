---
title: Agno Team - Agent Type and ADK Mapping
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/Agent-Type-and-ADK/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - Agent Type and ADK Mapping

## Agent type

This is a **team of agents**: a coordinator and named member roles use model-directed delegation or controlled routing.

## ADK mapping

An ADK-style external agent can participate as a remote team member through A2A/MCP only after card/identity/capability validation. It is not an implicit team member or permission provider.

### Configuration

1. Define team/member roles and skill lists.
2. Register external ADK agent card/endpoint.
3. Map capabilities to member tool allowlists.
4. Revalidate caller and workspace scope.
5. Store team/member/ADK revision and task IDs.

### Azure, Arize, Dynatrace and Hazelcast

Use Azure/Entra identity for external ADK services. Arize evaluates delegation/artifact quality. Dynatrace traces remote task latency and failures. Hazelcast caches only approved capability metadata.

## Acceptance checks

- ADK member cannot inherit the full team scope.
- Remote artifacts remain untrusted evidence.
- Delegation decisions and task IDs are traceable.
