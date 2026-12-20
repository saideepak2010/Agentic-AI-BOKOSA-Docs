---
title: Agno Workflow - Detailed Configuration Matrix
permalink: /Topic-Labs/Agentic-AI/Agno/Workflows/Configuration-Matrix/
parent: /Topic-Labs/Agentic-AI/Agno/Workflows/
---
# Agno Workflow - Detailed Configuration Matrix

## Learning objective

Configure a deterministic Agno workflow with ordered steps, conditional policy, MCP/A2A tasks, RBAC/OBO, databases, HITL, memory, observability and deployment.

## 1. Workflow contract

Use a workflow when the step order must remain controlled. Store workflow/spec revision, environment and approval gates in configuration.

```yaml
workflow:
  id: support-resolution-workflow
  revision: 6
  framework: agno
  pattern: workflow
  steps:
    - validate_request
    - retrieve_evidence
    - review_evidence
    - require_approval_for_write
    - execute_write
    - audit
```

## 2. Conditional logic

Separate routing rules from model output:

- No evidence -> abstain or escalate.
- Insufficient evidence -> retry bounded retrieval once.
- External write -> require HITL.
- Review conflict -> route to a reviewer.
- Timeout/error -> retry or dead-letter.

## 3. MCP configuration

Bind each workflow step to only the MCP servers/tools it needs. Revalidate server owner approval and OAuth/OBO scope before each tool call.

## 4. A2A configuration

Submit tasks to approved remote agents from dedicated workflow steps. Store task ID and returned artifact IDs. Validate remote agent card, output and authorization before continuing.

## 5. RBAC/OBO

Resolve caller/workspace role at workflow start and before write/MCP/A2A nodes. OBO calls preserve original subject plus MCP audience and scope.

## 6. Databases and memory

Bind workflow sessions/runs, checkpoint/session state, knowledge/vector store, memory store and approval/audit database independently. Use PostgreSQL in production and SQLite only locally.

## 7. HITL

Place approval after evidence and before mutation. Resume the original workflow/run/session. Recheck permission and external state after pause.

## 8. Persona, goals, skills and prompt

Each step can use reviewed skill instructions and a stable persona. The workflow graph—not the model—controls whether a step is allowed to run.

## 9. Observability

Record workflow revision, step, run/session, MCP/A2A task, decision route, HITL result, database, token usage and latency.

## 10. Docker/Kubernetes

Separate API, worker and workflow runtime where durable jobs require retry. Use network policies for MCP, vector, database and model egress.

## Acceptance checks

- A condition cannot route to an unauthorized tool.
- Replayed workflow runs do not duplicate writes.
- Approval remains bound to workflow revision.
- MCP/A2A scope and OBO identity are audited.
