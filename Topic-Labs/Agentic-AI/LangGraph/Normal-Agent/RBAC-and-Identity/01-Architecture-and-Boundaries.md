---
title: LangGraph Normal-Agent - RBAC and Identity- Architecture and Boundaries
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/RBAC-and-Identity/01-Architecture-and-Boundaries/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/RBAC-and-Identity/
---
# LangGraph Normal-Agent - RBAC and Identity: Architecture and Boundaries

## Purpose
This guide defines the architecture for RBAC, Entra identity, managed identity, and authorization in a LangGraph normal agent. Use it with the local [README](README.md) and the framework/pattern [configuration matrix](../Configuration-Matrix.md).

## Scope and ownership
- Define the owner, data classification, supported environments, and platform dependencies.
- Keep framework orchestration separate from enterprise security and source-of-truth services.
- Document which decisions are agent-made, system-made, and human-approved.

## Main design points
- authorize every tool and source with the caller identity
- separate human, workload, and service identities
- enforce tenant and workspace boundaries
- deny delegated or privileged actions on missing intent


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
