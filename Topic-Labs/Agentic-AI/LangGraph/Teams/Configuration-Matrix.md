---
title: LangGraph Team - Detailed Configuration Matrix
permalink: /Topic-Labs/Agentic-AI/LangGraph/Teams/Configuration-Matrix/
parent: /Topic-Labs/Agentic-AI/LangGraph/Teams/
---
# LangGraph Team - Detailed Configuration Matrix

## Learning objective

Configure a team-like supervisor, router or parallel LangGraph with shared state, reducers, MCP/A2A tools and approval boundaries.

## 1. Team graph

Choose supervisor/router, parallel researcher/reviewer branches or subgraphs. Keep each role's tool allowlist separate.

## 2. State and reducers

Define evidence and message reducers, duplicate handling and bounded merge depth.

## 3. MCP/A2A

Tool nodes call only allowlisted MCP tools. Remote A2A agents receive authenticated tasks and return artifacts; local application revalidates authorization and evidence.

## 4. Memory and persona

Each role has a persona/instructions and bounded skill list. Shared state is workspace-authorized; private memory remains user-scoped.

## 5. RBAC and OBO

The supervisor and every subgraph check the original user/workspace permission and the downstream tool scope.

## 6. HITL

Pause in a dedicated approval node. Parallel approvals must be resumed by interrupt ID. Recheck external state and permissions after resume.

## 7. Databases and lifecycle

Bind PostgreSQL checkpointer and Store separately. Version graph/team composition and member subgraph revisions together or link them with approval evidence.

## 8. Observability

Trace supervisor routing, branch IDs, subgraph runs, MCP/A2A calls, approval and token/cost metrics.

## 9. Docker/Kubernetes

Deploy supervisor and subgraphs with separate resource limits, network policies and database identities. Keep checkpoints and shared stores outside ephemeral pods.

## Acceptance checks

- Parallel branches cannot share private state unexpectedly.
- Reviewer cannot call researcher-only tools.
- Replay does not duplicate side effects.
- Remote artifacts are validated before generation.
