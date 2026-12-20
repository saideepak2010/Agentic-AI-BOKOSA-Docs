# Agno Engineering Guide

**Purpose:** Build, secure, persist, orchestrate, and operate Agno agents in an enterprise workspace.

## Contents

- [Learning hierarchy](#learning-hierarchy)
- [Prerequisites](#prerequisites)
- [1. Agent fundamentals](#1-agent-fundamentals)
- [2. Sessions, runs, memory and storage](#2-sessions-runs-memory-and-storage)
- [3. Tools and MCP](#3-tools-and-mcp)
- [4. Teams and workflows](#4-teams-and-workflows)
- [5. Human-in-the-loop](#5-human-in-the-loop)
- [6. RBAC, workspaces and security](#6-rbac-workspaces-and-security)
- [7. Knowledge and RAG](#7-knowledge-and-rag)
- [8. AgentOS, APIs and deployment](#8-agentos-apis-and-deployment)
- [9. Observability and evaluation](#9-observability-and-evaluation)
- [10. Lab sequence](#10-lab-sequence)
- [Official references](#official-references)
- [Video references](#video-references)

## Learning hierarchy

Study Agno only after completing Python, FastAPI/Pydantic, LLM fundamentals, and prompt/context engineering:

```text
Python/FastAPI
  -> LLM and prompt fundamentals
  -> Agno Agent
  -> Agno tools and MCP
  -> Agno memory/sessions/database
  -> Agno teams
  -> Agno workflows
  -> Human approval
  -> workspace RBAC and isolation
  -> knowledge/RAG
  -> AgentOS deployment and observability
```

## Prerequisites

- Python 3.12+, virtual environment, FastAPI and Pydantic fundamentals.
- Provider-neutral model adapter or local Ollama/LM Studio endpoint.
- PostgreSQL for durable platform/session/knowledge storage.
- An authenticated workspace identity and server-side role resolver.

Do not expose an AgentOS development instance to an untrusted network. Agno documentation states that development authorization may be disabled; enable authentication before deployment.

## 1. Agent fundamentals

An Agno `Agent` has an identity, instructions, model, tools, memory, sessions, knowledge, database, and runtime policy. The model should not decide permissions.

```python
from agno.agent import Agent

support_agent = Agent(
    name="Support Agent",
    instructions="Answer only from retrieved workspace evidence. Cite sources and abstain when evidence is missing.",
)
```

Production configuration should include:

- Stable agent ID and semantic name.
- Versioned instructions and prompt templates.
- Approved model key and fallback policy.
- Tool allowlist and read/write/admin risk level.
- Session/database binding.
- Knowledge base binding.
- Input/output schemas and guardrails.
- Maximum turns, timeout, token budget and retry policy.

## 2. Sessions, runs, memory and storage

A session groups a conversation. A run records one execution. A component with its own `db` prefers that database, while AgentOS can provide a platform default.

```python
from os import environ
from agno.db.postgres import PostgresDb

platform_db = PostgresDb(id="platform-db", db_url=environ["PLATFORM_DB_URL"])
support_db = PostgresDb(id="support-db", db_url=environ["SUPPORT_DB_URL"])
```

Separate stores for:

| Store | Purpose | Retention |
|---|---|---|
| Session/run database | Conversation continuity and run audit | Session retention policy |
| Shared knowledge | Documents, chunks and embeddings | Reindex and deletion policy |
| Memory/learning | User preferences and reusable facts | Explicit consent and reset |
| File system | Workspace documents/files | ACL and lifecycle policy |
| Platform database | RBAC, components, schedules, traces | Administrative backup and audit |

Never use a shared database as proof of authorization. Query private records only after server-side tenant and role checks.

## 3. Tools and MCP

Prefer reviewed Python tool functions or MCP tools with explicit JSON schemas.

```python

def search_workspace_documents(query: str, workspace_id: str) -> dict:
    """Search only the caller-authorized workspace."""
    # Resolve workspace_id and caller identity before invoking retrieval.
    return {"query": query, "workspace_id": workspace_id, "matches": []}
```

Tool rules:

- Use allowlists and argument validation.
- Separate read, write and admin credentials.
- Require user confirmation for consequential writes.
- Use idempotency keys for retries.
- Attach source and tenant metadata to observations.
- Pass the authenticated caller and workspace through the runtime context.
- Never let a model supply a role or secret as proof of authorization.

Agno can expose AgentOS components through MCP or consume external MCP tools. Publish only selected tools using `MCPConfig`; keep lifecycle tools enabled only if continued/cancelled paused runs are required.

## 4. Teams and workflows

Use a team when model-directed coordination is appropriate. Use a deterministic workflow when the order and evidence gates must remain controlled.

```python
from agno.agent import Agent

researcher = Agent(name="Researcher", instructions="Retrieve and summarize only supplied evidence")
reviewer = Agent(name="Reviewer", instructions="Verify claims, citations and missing evidence")

# Team: model-directed delegation.
# Workflow: explicit ordered steps and approvals.
```

Prefer workflows for regulated or replayable operations. Prefer teams for flexible investigation where delegation can vary. Test both routing decisions and deterministic stop conditions.

## 5. Human-in-the-loop

Require approval before sensitive tool calls. Preserve the original run ID, session ID, component ID, requested arguments, artifact revision and approver identity.

```python
# Conceptual approval record
{
  "run_id": "run-123",
  "session_id": "session-456",
  "workspace_id": "workspace-789",
  "component_id": "support",
  "component_revision": 4,
  "tool": "send_customer_email",
  "arguments_hash": "sha256:...",
  "status": "pending",
  "approver_role_required": "workspace.operator"
}
```

Approval rules:

- Resume or continue only the original run.
- Re-check permissions after the pause.
- Re-read external state before a mutation.
- Make writes idempotent.
- Prevent approval replay.
- Audit approval, rejection and cancellation.

## 6. RBAC, workspaces and security

Recommended workspace roles:

| Role | Read | Draft | Publish/run | Integration admin |
|---|---|---|---|---|
| Viewer | Yes | No | No | No |
| Editor | Yes | Yes | Test only | No |
| Operator | Yes | Limited | Execute | No |
| Integrator | Yes | Integration config | Integration test | Yes |
| Workspace Admin | Yes | All | Publish/rollback | All |

Use scopes such as `agents:read`, `agents:run`, `sessions:read`, `sessions:write`, `agent_os:admin`, plus workspace-specific permissions. `agent_os:admin` is broader than workspace execution and must not be granted casually.

User isolation keeps private sessions/user state separate. Shared knowledge or files require explicit namespace and ACL design.

## 7. Knowledge and RAG

Agno knowledge should be workspace-scoped and versioned. An indexed content record and vector record should include:

- Tenant/workspace/document IDs.
- Document ACL profile.
- Source URL and document path.
- Content hash.
- Chunking profile.
- Embedding model and revision.
- Index version.
- Processing status and deletion status.

Use hybrid search where exact terms and semantic concepts both matter. Apply workspace and document filters before retrieval and recheck authorization before passing evidence to the model.

## 8. AgentOS, APIs and deployment

AgentOS exposes agents, teams, workflows, sessions, runs and MCP services. Register components from validated specifications rather than arbitrary user-submitted Python.

Deployment checklist:

- Enable JWT/OIDC authorization outside development.
- Configure `user_isolation=True` where private sessions are required.
- Use a service account for unattended integration calls.
- Configure the platform database and component databases explicitly.
- Turn on trace export and audit events.
- Restrict AgentOS and MCP endpoints to approved networks.
- Store credentials in a managed secret system.
- Back up platform and external databases independently.

## 9. Observability and evaluation

Record:

- Run/component/trace IDs.
- Agent, team or workflow revision.
- Model and provider.
- Input/output token counts and latency.
- Tool names and schema-validated arguments.
- Tool authorization decisions.
- HITL pause/approval outcome.
- RAG sources, candidate count and rerank outcome.
- Cost and error reasons.

Evaluation should cover response quality, citation grounding, tool correctness, tenant isolation, approval replay, model fallback and database recovery.

## 10. Lab sequence

1. Create a local echo agent and API test.
2. Add PostgreSQL sessions and run retrieval.
3. Add one read-only tool.
4. Add a workspace/user ACL check.
5. Add an MCP server and expose one agent as a tool.
6. Add reviewer/researcher team routing.
7. Convert it to a deterministic workflow.
8. Add approval before a write tool.
9. Add a knowledge base and hybrid retrieval.
10. Add tracing, evaluation and a rollback test.

## Official references

- [Agno overview](https://docs.agno.com/)
- [Agno storage](https://docs.agno.com/features/storage)
- [Agno security and auth](https://docs.agno.com/features/security-and-auth)
- [Agno MCP server](https://docs.agno.com/features/mcp-server)
- [Agno Agent API](https://docs.agno.com/features/api)
- [Agno AgentOS runtime](https://docs.agno.com/features/runtime)
- [Agno knowledge](https://docs.agno.com/features/sdk/knowledge)
- [Agno human-in-the-loop](https://docs.agno.com/features/human-in-the-loop)
- [Agno GitHub](https://github.com/agno-agi/agno)

## Video references

These are discovery searches, not a guarantee of verified course quality:

- [Agno agent framework tutorial](https://www.youtube.com/results?search_query=Agno+agent+framework+tutorial)
- [Agno teams workflows tutorial](https://www.youtube.com/results?search_query=Agno+teams+workflows+tutorial)
- [Agno AgentOS MCP tutorial](https://www.youtube.com/results?search_query=Agno+AgentOS+MCP+tutorial)
- [Agno PostgreSQL storage tutorial](https://www.youtube.com/results?search_query=Agno+PostgreSQL+storage+tutorial)
- [Agno human approval tutorial](https://www.youtube.com/results?search_query=Agno+human+in+the+loop+approval+tutorial)
