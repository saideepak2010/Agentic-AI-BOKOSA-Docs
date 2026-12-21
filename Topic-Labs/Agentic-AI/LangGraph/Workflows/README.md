---
title: LangGraph Workflow Labs
permalink: /Topic-Labs/Agentic-AI/LangGraph/Workflows/
parent: /Topic-Labs/Agentic-AI/LangGraph/
---
# LangGraph Workflow Labs

## Subfolders

- [LangGraph Workflow - A2A](A2A/README.md)
- [LangGraph Workflow - Agent Type and ADK Mapping](Agent-Type-and-ADK/README.md)
- [LangGraph Workflow - Databases](Databases/README.md)
- [LangGraph Workflow - Docker and Kubernetes](Docker-Kubernetes-and-Agents/README.md)
- [LangGraph Workflow - External Sources](External-Sources/README.md)
- [LangGraph Workflow - Integrations and Toolkits](Integrations-and-Toolkits/README.md)
- [LangGraph Workflow - MCP](MCP/README.md)
- [LangGraph Workflow - Memory and Persona](Memory-and-Persona/README.md)
- [LangGraph Workflow - Observability and Reliability](Observability-and-Reliability/README.md)
- [LangGraph Workflow - RBAC and Identity](RBAC-and-Identity/README.md)
- [LangGraph Workflow - Workspace and Lifecycle](Workspace-and-Lifecycle/README.md)

## Documents

- [LangGraph Conditional Edges](03-Conditional-Edges.md)
- [LangGraph Workflow - Detailed Configuration Matrix](Configuration-Matrix.md)

## Learning order

1. Team vs workflow.
2. StateGraph sequence.
3. Conditional edges.
4. Reducers and parallel steps.
5. Loop and retry guards.
6. Checkpoints and resume.
7. HITL approval.
8. MCP tools.
9. A2A tasks.
10. RAG stages.

## Lab topics

- [Workflow vs team](01-Workflow-vs-Team.md)
- [StateGraph sequence](02-StateGraph-Sequence.md)
- [Conditional edges](03-Conditional-Edges.md)
- [Reducers and parallel steps](04-Reducers-and-Parallel-Steps.md)
- [Loop and retry guards](05-Loop-and-Retry-Guards.md)
- [Checkpoints and resume](06-Checkpoints-and-Resume.md)
- [HITL in workflow](07-HITL-in-Workflow.md)
- [MCP tools in workflow](08-MCP-Tools-in-Workflow.md)
- [A2A tasks in workflow](09-A2A-Tasks-in-Workflow.md)
- [RAG in workflow](10-RAG-in-Workflow.md)
- [Detailed workflow configuration matrix](Configuration-Matrix.md)

## Detailed configuration topics

- [A2A](A2A/README.md)
- [Agent type and ADK mapping](Agent-Type-and-ADK/README.md)
- [Databases](Databases/README.md)
- [Docker/Kubernetes](Docker-Kubernetes-and-Agents/README.md)
- [External sources](External-Sources/README.md)
- [Integrations and toolkits](Integrations-and-Toolkits/README.md)
- [MCP](MCP/README.md)
- [Memory and persona](Memory-and-Persona/README.md)
- [Observability and reliability](Observability-and-Reliability/README.md)
- [RBAC and identity](RBAC-and-Identity/README.md)
- [Workspace and lifecycle](Workspace-and-Lifecycle/README.md)

## Reference MCP/A2A source pages

- [MCP concepts](MCP/01-MCP-Concepts.md)
- [MCP server](MCP/02-Building-an-MCP-Server.md)
- [MCP client](MCP/03-Consuming-MCP-Tools.md)
- [MCP authentication](MCP/04-MCP-Authentication-and-Authorization.md)
- [MCP lifecycle](MCP/05-MCP-Lifecycle-and-Paused-Runs.md)
- [A2A agent cards](A2A/01-A2A-Concepts-and-Agent-Cards.md)
- [A2A task lifecycle](A2A/02-Task-Lifecycle-and-Artifacts.md)
- [A2A streaming](A2A/03-Streaming-and-Events.md)
- [A2A authentication](A2A/04-A2A-Authentication-and-Trust.md)

Conditional edges should be deterministic, bounded and policy-controlled.
