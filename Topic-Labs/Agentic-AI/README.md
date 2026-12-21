---
title: Agentic AI Framework Labs
permalink: /Topic-Labs/Agentic-AI/
parent: /Topic-Labs/
---
# Agentic AI Framework Labs

## Subfolders

- [Agno Framework Labs](Agno/README.md)
- [Forward-Deployed Delivery Labs](Forward-Deployed-Delivery/README.md)
- [LangGraph Framework Labs](LangGraph/README.md)

This track compares the two primary orchestration models used in this course:

- **Agno:** component-oriented agents, teams, workflows, sessions, storage, AgentOS and MCP integration.
- **LangGraph:** explicit graph state, nodes, edges, reducers, subgraphs, checkpoints, stores and interrupts.

## Learning order

```text
Normal agent
  -> RAG agent
  -> Teams
  -> Deterministic workflows
  -> MCP integration
  -> A2A integration
  -> workspace RBAC and identity
  -> spec/artifact lifecycle
  -> observability and deployment
```

## Framework tracks

- [Agno framework labs](Agno/README.md)
- [LangGraph framework labs](LangGraph/README.md)
- [Back to Topic Labs](../README.md)

## Pattern parity

| Pattern | Agno emphasis | LangGraph emphasis |
|---|---|---|
| Normal agent | Agent identity, instructions, tools, memory and sessions | Typed state, nodes, routing and tool loop |
| RAG agent | Knowledge, vector storage, search and citations | Retrieval graph, retries and sufficiency gates |
| Teams | Model-directed delegation or controlled team roles | Supervisor/router graph or parallel branches |
| Workflows | Ordered workflow steps and approvals | StateGraph sequence, conditional edges and checkpoints |

## Detailed configuration matrices

| Pattern | Agno configuration | LangGraph configuration |
|---|---|---|
| Normal agent | [Agno normal agent matrix](Agno/Normal-Agent/Configuration-Matrix.md) | [LangGraph normal agent matrix](LangGraph/Normal-Agent/Configuration-Matrix.md) |
| RAG agent | [Agno RAG matrix](Agno/RAG-Agent/Configuration-Matrix.md) | [LangGraph RAG matrix](LangGraph/RAG-Agent/Configuration-Matrix.md) |
| Team of agents | [Agno team matrix](Agno/Teams/Configuration-Matrix.md) | [LangGraph team matrix](LangGraph/Teams/Configuration-Matrix.md) |
| Workflow | [Agno workflow matrix](Agno/Workflows/Configuration-Matrix.md) | [LangGraph workflow matrix](LangGraph/Workflows/Configuration-Matrix.md) |

Every matrix separates MCP, A2A, identity/RBAC/OBO, databases, memory/persona, workspace/spec lifecycle, observability, toolkits and Docker/Kubernetes deployment for that framework/pattern.

## Forward-Deployed-Delivery

- [Forward-Deployed-Delivery labs](Forward-Deployed-Delivery/README.md)

## Universal acceptance checks

- The lab has a local/no-account route where possible.
- Identity and tenant scope come from server-side context.
- The model cannot grant itself RBAC, MCP or database permissions.
- MCP and A2A calls are authenticated, allowlisted and audited.
- HITL approval rechecks authorization and external state.
- Artifact revision and environment are recorded.
- Token usage and latency are observable.
- Mutating operations are idempotent or replay-safe.

## Agent type and external-source coverage

Every Agno and LangGraph pattern has two dedicated guides:

- **Agent type and ADK:** normal, RAG, team or workflow classification and interoperability with ADK-style external agents.
- **External sources:** SharePoint, Git and Azure configuration, identity, ACL, provenance and environment isolation.

See both from each pattern README. ADK-style discovery and external-source retrieval are not authorization; workspace RBAC, MCP/A2A trust and document ACL remain server-side controls.

---

## Permalinks

- [Agno framework labs](Agno/README.md)
- [LangGraph framework labs](LangGraph/README.md)
- [Back to Topic Labs](../README.md)
- [Forward-Deployed-Delivery labs](Forward-Deployed-Delivery/README.md)

## Nested Navigation

- **Agentic AI Framework Labs**
  - [Agno framework labs](Agno/README.md)
  - [LangGraph framework labs](LangGraph/README.md)
  - [Back to Topic Labs](../README.md)
  - [Forward-Deployed-Delivery labs](Forward-Deployed-Delivery/README.md)
