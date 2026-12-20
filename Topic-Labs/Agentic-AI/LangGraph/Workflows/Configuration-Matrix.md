---
title: LangGraph Workflow - Detailed Configuration Matrix
permalink: /Topic-Labs/Agentic-AI/LangGraph/Workflows/Configuration-Matrix/
parent: /Topic-Labs/Agentic-AI/LangGraph/Workflows/
---
# LangGraph Workflow - Detailed Configuration Matrix

## Learning objective

Configure a deterministic LangGraph workflow with conditional edges, MCP/A2A tasks, RBAC, databases, HITL, observability and deployment.

## 1. Workflow contract

Use StateGraph for explicit sequence and `add_conditional_edges` for bounded routing. Store workflow/spec revision in state and audit records.

## 2. MCP/A2A nodes

Expose MCP calls in dedicated tool nodes. Submit A2A tasks in dedicated task nodes. Return only validated artifacts to the next node.

## 3. RBAC and OBO

Check user/workspace/action permission before graph start and before write/admin nodes. OBO calls preserve original subject and approved audience/scope.

## 4. Databases

Bind PostgreSQL checkpointer to thread state. Bind Store to shared approved facts. Bind external database tools to separate read-only accounts.

## 5. Memory/persona/skills

Keep persona and skill instructions in reviewed workflow configuration. Memory is not a routing authorization mechanism.

## 6. Conditional routing

Use deterministic predicates. Add maximum loop count and retry budget. Route failures to audit/reject/retry nodes rather than repeated model routing.

## 7. HITL

Place interrupts before external side effects. Resume with typed approval and original thread ID. Re-read external state before mutation.

## 8. Docker/Kubernetes

Deploy runtime/worker/API separately, use persistent checkpoint DB, restrict network paths and expose secret references rather than values.

## 9. Observability

Trace graph revision, nodes, predicates, MCP/A2A tasks, interrupt/approval, database, token and cost fields.

## Acceptance checks

- Unknown route stops at a safe node.
- Loop/timeout limits are enforced.
- Side effects happen once.
- Approval remains tied to original workflow revision.
