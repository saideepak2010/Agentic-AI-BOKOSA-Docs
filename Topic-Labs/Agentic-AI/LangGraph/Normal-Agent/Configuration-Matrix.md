---
title: LangGraph Normal Agent - Detailed Configuration Matrix
permalink: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/Configuration-Matrix/
parent: /Topic-Labs/Agentic-AI/LangGraph/Normal-Agent/
---
# LangGraph Normal Agent - Detailed Configuration Matrix

## Learning objective

Configure a normal LangGraph agent with typed state, a durable checkpointer/Store, MCP/A2A tools, RBAC/OBO, HITL, database bindings and deployment.

## 1. Agent graph

Define state, nodes and routing explicitly. Include workspace, thread/run, caller and artifact revision in server-resolved context rather than untrusted user state.

## 2. MCP configuration

Allowlist MCP endpoints/tools and validate arguments. Store OAuth/OBO references externally. Call read tools within nodes; place write tools after interrupts or in separate approval nodes.

## 3. A2A configuration

Authenticate agent-card origin and remote endpoint. Submit a task with run/workspace context and record task/artifact IDs. Validate remote output and authorization again.

## 4. RBAC and OBO

Resolve workspace role from identity. Check permission before graph execution and again before every write/admin node or tool. For OBO, enforce user and downstream audience/scope.

## 5. Checkpointer and Store

Use PostgreSQL checkpointer for thread state and HITL continuity. Use Store for cross-thread preferences/shared facts. Use SQLite only for local development.

## 6. Memory and persona

Keep private memory user-scoped and shared memory namespace-scoped. Persona only changes response style.

## 7. Artifact lifecycle

Compile only an approved graph revision. Store graph spec hash, source commit, checkpointer schema and validation report. Rollback selects a previous revision.

## 8. HITL

Use typed `interrupt()` and the same thread ID. Put side effects after interrupt and make writes idempotent. Revalidate permission and external state after resume.

## 9. Observability

Trace graph revision, thread/run IDs, node, MCP/A2A call, interrupt, approval, token and latency fields.

## 10. Docker/Kubernetes

Run runtime in non-root pods, separate API/worker/runtime, persistent PostgreSQL and restricted egress.

## Acceptance checks

- Unauthorized state cannot route to tool nodes.
- Checkpoint resume does not replay writes twice.
- MCP/A2A discovery is not authorization.
- OBO scope cannot widen at resume.
