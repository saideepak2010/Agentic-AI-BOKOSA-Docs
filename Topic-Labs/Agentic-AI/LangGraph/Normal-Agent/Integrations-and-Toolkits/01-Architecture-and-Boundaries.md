---
title: LangGraph Normal-Agent - Integrations and Toolkits- Architecture and Boundaries
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Integrations-and-Toolkits/01-Architecture-and-Boundaries/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Integrations-and-Toolkits/
---
# LangGraph Normal-Agent - Integrations and Toolkits: Architecture and Boundaries

## Purpose
This guide defines the architecture for toolkits, SaaS APIs, SharePoint, Git, and enterprise connectors in a LangGraph normal agent. Use it with the local [README](README.md) and the framework/pattern [configuration matrix](../Configuration-Matrix.md).

## Scope and ownership
- Define the owner, data classification, supported environments, and platform dependencies.
- Keep framework orchestration separate from enterprise security and source-of-truth services.
- Document which decisions are agent-made, system-made, and human-approved.

## Main design points
- use typed tool contracts
- separate read and write permissions
- validate tenant, repository, and site scope
- record request, decision, and result evidence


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
