---
title: LangGraph Normal-Agent - Databases- Architecture and Boundaries
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Databases/01-Architecture-and-Boundaries/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Databases/
---
# LangGraph Normal-Agent - Databases: Architecture and Boundaries

## Purpose
This guide defines the architecture for durable platform, session, memory, knowledge, and audit databases in a LangGraph normal agent. Use it with the local [README](README.md) and the framework/pattern [configuration matrix](../Configuration-Matrix.md).

## Scope and ownership
- Define the owner, data classification, supported environments, and platform dependencies.
- Keep framework orchestration separate from enterprise security and source-of-truth services.
- Document which decisions are agent-made, system-made, and human-approved.

## Main design points
- separate authoritative stores from caches
- enforce tenant and environment isolation
- use managed identity and least-privilege roles
- plan migrations, backup, restore, retention, and recovery


## Recommended architecture
```text
Caller -> Identity/RBAC -> Agent -> Typed Tools/Retrievers -> Enterprise Services
                                      |
                                      +-> State Store / Memory (policy-bound)
                                      +-> Audit/Telemetry -> Arize + Dynatrace
```

## Framework placement
In Agno, model adapters, tools, sessions, AgentOS, and team/workflow boundaries should remain explicit. In LangGraph, place validation and routing in typed state nodes and edges; preserve checkpointed state with reducers that cannot silently overwrite protected fields.

## Decision record
Record the selected service, owner, environment, retention, failure mode, compatibility version, and approval evidence before implementation.
