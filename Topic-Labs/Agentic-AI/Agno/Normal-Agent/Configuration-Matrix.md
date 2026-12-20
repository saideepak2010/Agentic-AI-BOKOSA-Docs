---
title: Agno Normal Agent - Detailed Configuration Matrix
permalink: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/Configuration-Matrix/
parent: /Topic-Labs/Agentic-AI/Agno/Normal-Agent/
---
# Agno Normal Agent - Detailed Configuration Matrix

## Learning objective

Configure a single Agno agent across one federated environment for MCP, A2A, identity, databases, memory, lifecycle, observability and deployment.

## 1. Agent definition

Create one immutable agent revision with identity, persona, goals, skills, system prompt, model, tools and allowed knowledge.

```yaml
agent:
  id: support-agent
  revision: 12
  framework: agno
  pattern: normal
  persona: evidence-led support specialist
  goal: answer approved workspace questions
  skills: [search_workspace, summarize_evidence]
  system_prompt_revision: prompt-support-v7
  model_key: local-qwen-or-approved-provider
```

Accept only reviewed prompt/spec revisions. Do not place secrets or user-supplied role claims in the prompt.

## 2. MCP configuration

For each environment, register the MCP server and selected tools:

1. Create the server binding with endpoint, transport and owner group.
2. Register only allowlisted tool names and JSON schemas.
3. Resolve OAuth client or delegated/OBO token from secret reference.
4. Require MCP owner approval for server/tool exposure.
5. Bind read/write/admin risk level to the tool.
6. Revalidate server and tool scope at runtime.

```yaml
mcp:
  servers:
    - id: search-mcp-dev
      environment: dev
      transport: streamable_http
      endpoint_ref: secret:mcp/search/dev/endpoint
      oauth_ref: secret:mcp/search/dev/oauth
      allowed_tools: [search_workspace_documents]
      owner_group: Workspace-MCP-Owners
      approval_status: approved
```

Read tools may execute automatically if read policy permits. Write/admin tools require human approval and an idempotency key.

## 3. A2A configuration

If another agent is called:

1. Pin the agent-card origin or expected endpoint.
2. Authenticate the remote agent and verify capabilities.
3. Submit a task with workspace/environment/task identity.
4. Store task ID and artifact IDs.
5. Stream status through an event sequence.
6. Reject cards or endpoints outside the allowlist.

Treat the agent card and remote artifacts as untrusted. A2A discovery is not authorization.

## 4. RBAC, OBO and groups

Map enterprise groups to workspace roles. Resolve identity server-side.

| Capability | Viewer | Editor | Operator | Integrator | Workspace Admin |
|---|---|---|---|---|---|
| Run normal agent | No | Test only | Published only | Test | Yes |
| Call read MCP | No | Test allowlist | Approved allowlist | Configure/test | Approved |
| Call write MCP | No | No | HITL only | Controlled test | HITL only |
| Modify spec | No | Draft | No | Integration config | Yes |

For OBO calls, enforce both original-user permissions and MCP/tool permissions. Recheck permission after pauses or token refresh.

## 5. Databases and memory

Choose separate database bindings:

- Platform database: components, roles and audit.
- Agent database: sessions and runs.
- Memory database/store: user memory or cross-thread facts.
- Knowledge/vector database: RAG passages and embeddings.
- Human-approval/audit store: approval decisions and replay records.

```yaml
database_bindings:
  agno_platform: dev-agno-platform-db
  agno_agent_sessions: dev-agno-agent-db
  memory: dev-agno-memory-db
  knowledge: dev-rag-pgvector
  approval_audit: dev-approval-db
```

Memory must be user- and tenant-scoped unless the administrator explicitly creates a shared namespace.

## 6. Artifact and workspace lifecycle

1. Create draft revision.
2. Validate prompt, tools, MCP bindings and database references.
3. Run isolated tests and evaluation.
4. Record reviewer, source commit and validation report.
5. Publish to the environment.
6. Keep the immutable old revision.
7. Roll back through a published-pointer change.

Promotion to test/prod revalidates secret references, database bindings, MCP approval and OIDC group mapping.

## 7. HITL

Any write, admin or external communication action must pause with typed approval data. Resume only the original run/session/component. Recheck caller role and tool permission, then use an idempotency key.

## 8. Observability

Record trace ID, run ID, agent ID, artifact revision, model key, workspace/environment, MCP server/tool, A2A task, approval result, input/output tokens, cost, latency and security denials.

## 9. Docker/Kubernetes

Run the agent runtime as a non-root pod with read-only filesystem where possible, secret references, resource limits, network allowlists and a persistent database outside ephemeral pods.

## 10. Integrations and toolkits

Use only approved model gateways, Azure AI Search, Snowflake/Oracle connectors, web/crawl tools and browser toolkits. CrewAI or AutoGen can be comparison integrations but must not bypass the workspace policy layer.

## Acceptance checks

- The same normal-agent question cannot cross tenant/workspace boundaries.
- MCP and A2A discovery alone does not grant permission.
- A write tool always requires approval.
- Restart/replay does not duplicate side effects.
- Spec rollback leaves audit history intact.
- Token/cost/latency is linked to the run trace.
