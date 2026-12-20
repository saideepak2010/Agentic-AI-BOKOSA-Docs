---
title: Agno Team - Memory and Persona
permalink: /Topic-Labs/Agentic-AI/Agno/Teams/Memory-and-Persona/
parent: /Topic-Labs/Agentic-AI/Agno/Teams/
---
# Agno Team - Memory and Persona

## Detailed implementation

Define team persona and per-member personas/goals/skills. Separate private member memory, shared team memory and workspace facts.

### Azure/database

Persist in approved Azure PostgreSQL/Agno storage with environment-specific credentials and retention.

### Arize and Dynatrace

Arize evaluates private/shared memory relevance and leakage. Dynatrace monitors memory-store latency/errors.

### Hazelcast

Cache short-lived approved team facts/capability metadata. Key by tenant/workspace/team/member/namespace and apply TTL/invalidation.

## Acceptance checks

- Shared memory is explicitly workspace-authorized.
- Member memory cannot cross users.
- Persona changes style, not permissions.
