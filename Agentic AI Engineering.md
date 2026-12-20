# Agentic AI Engineering | Detailed Course Material

**Purpose:** Practical engineering handbook accompanying the learning playbook. The code is instructional, with local examples first. Pin dependencies and review current SDK docs before production use.

## Contents

- [Recommended learning hierarchy](#recommended-learning-hierarchy)
- [Agno Engineering Guide](#agno-engineering-guide)
- [LangGraph Engineering Guide](#langgraph-engineering-guide)
- [84-Day Learning Calendar](#84-day-learning-calendar)
- [Architecture and project organization](#architecture-and-project-organization)
- [Platform workspace configuration and RBAC](#platform-workspace-configuration-and-rbac)
- [RAG architecture, chunking, search, embeddings, reranking, and guardrails](#rag-architecture-chunking-search-embeddings-reranking-and-guardrails)
- [Module 01: Python engineering](#module-01-python-engineering)
- [Module 02: FastAPI and Pydantic](#module-02-fastapi-and-pydantic)
- [Module 03: LLM fundamentals](#module-03-llm-fundamentals)
- [Module 04: Prompt and context engineering](#module-04-prompt-and-context-engineering)
- [Module 05: Agno agents](#module-05-agno-agents)
- [Module 06: Agno teams and workflows](#module-06-agno-teams-and-workflows)
- [Module 07: LangGraph](#module-07-langgraph)
- [Module 08: RAG engineering](#module-08-rag-engineering)
- [Module 09: Guardrails and AI safety](#module-09-guardrails-and-ai-safety)
- [Module 10: MCP](#module-10-mcp)
- [Module 11: A2A](#module-11-a2a)
- [Module 12: Crawling and toolkits](#module-12-crawling-and-toolkits)
- [Module 13: Oracle integration](#module-13-oracle-integration)
- [Module 14: Snowflake and medallion](#module-14-snowflake-and-medallion)
- [Module 15: Workspaces and agent platform](#module-15-workspaces-and-agent-platform)
- [Module 16: Multi-model gateway](#module-16-multi-model-gateway)
- [Module 17: Azure AI Search and Foundry](#module-17-azure-ai-search-and-foundry)
- [Module 18: AWS AI and Bedrock](#module-18-aws-ai-and-bedrock)
- [Module 19: Docker and container security](#module-19-docker-and-container-security)
- [Module 20: Kubernetes pods and ingress](#module-20-kubernetes-pods-and-ingress)
- [Module 21: GitOps with Argo CD](#module-21-gitops-with-argo-cd)
- [Module 22: Observability and Dynatrace](#module-22-observability-and-dynatrace)
- [Module 23: Agent Pulse and evaluations](#module-23-agent-pulse-and-evaluations)
- [Module 24: Playwright and agent testing](#module-24-playwright-and-agent-testing)
- [Module 25: Production reliability](#module-25-production-reliability)
- [Module 26: Forward deployed integration](#module-26-forward-deployed-integration)
- [Runnable starter 1: FastAPI workspace and agent registry](#runnable-starter-1-fastapi-workspace-and-agent-registry)
- [Runnable starter 2: LangGraph deterministic workflow](#runnable-starter-2-langgraph-deterministic-workflow)
- [Skills, roles, persona, and system prompts](#skills-roles-persona-and-system-prompts)
- [RAG implementation checklist](#rag-implementation-checklist)
- [Security and governance checklist](#security-and-governance-checklist)
- [Forward-deployed engineering delivery checklist](#forward-deployed-engineering-delivery-checklist)
- [Official references](#official-references)
- [Individual topic labs](#individual-topic-labs)

## Recommended learning hierarchy

Study in dependency order. Do not start framework orchestration before Python, FastAPI/Pydantic and provider-neutral LLM fundamentals are stable.

```text
1. Python 3, async, typing, pytest
2. FastAPI, Pydantic, OpenAPI, auth and persistence
3. LLM fundamentals and prompt/context engineering
4. Agno agents, tools, storage and AgentOS
5. LangGraph state, nodes, persistence and approvals
6. RAG, chunking, embeddings, hybrid search and reranking
7. MCP, A2A and external source governance
8. Workspace RBAC, artifacts and integration configuration
9. Docker, Kubernetes, GitOps and observability
10. Evaluation, reliability, Playwright and forward-deployed delivery
```

Complete a thin vertical slice at each stage. Add tests and audit evidence before increasing framework complexity.

## Agno Engineering Guide

Use the [Agno Engineering Guide (Markdown)](Agno%20Engineering%20Guide%20%28Markdown%29.md) and [Agno Engineering Guide PDF](Agno%20Engineering%20Guide%20%28PDF%29.pdf) for Agent, team, workflow, database, memory, MCP, AgentOS, RBAC and human-approval design.

## LangGraph Engineering Guide

Use the [LangGraph Engineering Guide (Markdown)](LangGraph%20Engineering%20Guide%20%28Markdown%29.md) and [LangGraph Engineering Guide PDF](LangGraph%20Engineering%20Guide%20%28PDF%29.pdf) for StateGraph, reducers, subgraphs, checkpointers, stores, interrupts, HITL, streaming and durable RAG workflows.

## 84-Day Learning Calendar

Use the [84-Day Learning Calendar (Markdown)](Agentic%20AI%2084-Day%20Learning%20Calendar%20%28Markdown%29.md), [84-Day Learning Calendar PDF](Agentic%20AI%2084-Day%20Learning%20Calendar%20%28PDF%29.pdf), and [interactive Jira-style HTML planner](Agentic%20AI%20Learning%20Planner.html). The calendar moves from beginner foundations to advanced deployment and customer handover.

## Architecture and project organization

```text
agent-platform/
  api/main.py
  domain/
  agents/
  tools/
  retrieval/
  workers/
  tests/
  ui/
  e2e/
  deploy/docker/
  deploy/helm/
  gitops/
  observability/
```

The control plane stores specifications, permissions and deployment state. The data plane executes agents and tools. Never trust arbitrary user code or user-supplied roles as authorization.

## Platform workspace configuration and RBAC

| Role | Read | Draft | Publish/run | Integration admin |
|---|---|---|---|---|
| Viewer | Yes | No | No | No |
| Editor | Yes | Yes | Test only | No |
| Operator | Yes | Limited | Execute | No |
| Integrator | Yes | Integration config | Integration test | Yes |
| Workspace Admin | Yes | All | Publish/rollback | All |

Use atomic permissions such as `workspace.read`, `spec.create`, `spec.publish`, `artifact.write`, `run.execute`, `integration.configure`, `rag.index`, `approval.approve` and `workspace.member.manage`. Derive the workspace and roles from the authenticated identity and server-side group mappings.

```python
from enum import StrEnum
from pydantic import BaseModel, Field

class WorkspaceRole(StrEnum):
    VIEWER = "viewer"
    EDITOR = "editor"
    OPERATOR = "operator"
    INTEGRATOR = "integrator"
    ADMIN = "admin"

ROLE_PERMISSIONS = {
    WorkspaceRole.VIEWER: frozenset({"workspace.read", "spec.read", "artifact.read", "run.read", "rag.query"}),
    WorkspaceRole.EDITOR: frozenset({"workspace.read", "spec.create", "spec.update_draft", "artifact.write", "integration.read", "rag.query"}),
    WorkspaceRole.OPERATOR: frozenset({"workspace.read", "run.execute", "run.cancel", "approval.approve", "approval.reject", "rag.query"}),
    WorkspaceRole.INTEGRATOR: frozenset({"workspace.read", "integration.read", "integration.configure", "integration.test", "rag.index", "rag.query"}),
    WorkspaceRole.ADMIN: frozenset({"workspace.read", "workspace.member.manage", "spec.publish", "spec.rollback", "artifact.delete", "run.execute", "integration.configure", "integration.secret.read", "rag.index"}),
}

class AuthorizationContext(BaseModel):
    caller_id: str = Field(min_length=1)
    tenant_id: str = Field(min_length=1)
    workspace_id: str = Field(min_length=1)
    roles: list[WorkspaceRole]


def require_permission(context: AuthorizationContext, permission: str) -> None:
    granted = set().union(*(ROLE_PERMISSIONS[role] for role in context.roles))
    if permission not in granted:
        raise PermissionError(f"Caller lacks {permission} for workspace {context.workspace_id}")
```

### Artifact lifecycle and spec versioning

Create immutable revisions for agents, prompts, graphs, RAG profiles, tool lists and guardrails:

```text
Draft -> Review -> Approved -> Published -> Deprecated -> Retired
             \-> Rejected
```

```python
from datetime import datetime, UTC
from typing import Any, Literal
from pydantic import BaseModel, Field

class SpecRevision(BaseModel):
    artifact_id: str
    version: int = Field(gt=0)
    status: Literal["draft", "review", "approved", "published", "deprecated", "rejected", "retired"]
    spec: dict[str, Any]
    content_hash: str
    created_by: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))

class PublishRequest(BaseModel):
    revision_id: str
    source_commit: str
    validation_report_id: str
```

Publishing must atomically validate integration references, secrets, approval and evaluation. Rollback selects an approved immutable revision and does not rewrite history.

### Workspace database, MCP and tool bindings

```python
from typing import Literal
from pydantic import AnyHttpUrl, BaseModel, Field

class DatabaseBinding(BaseModel):
    provider: Literal["agno_postgres", "langgraph_postgres", "langgraph_sqlite"]
    reference: str
    purpose: Literal["sessions", "checkpoints", "memory", "knowledge", "audit"]

class MCPServerBinding(BaseModel):
    server_id: str
    transport: Literal["streamable_http", "stdio", "sse"]
    endpoint: AnyHttpUrl | None = None
    allowed_tools: list[str] = Field(default_factory=list)
    read_only: bool = True

class ToolBinding(BaseModel):
    tool_id: str
    risk: Literal["read", "write", "admin"]
    requires_hitl: bool = False

class WorkspaceSpec(BaseModel):
    workspace_id: str
    databases: list[DatabaseBinding]
    mcp_servers: list[MCPServerBinding]
    tools: list[ToolBinding]
    embedding_model_key: str
    reranker_model_key: str | None = None
    chunking_profile: str
    search_profile: str
```

Use PostgreSQL for durable Agno platform/state and LangGraph PostgreSQL checkpointers. Use SQLite only for local development. Store credentials in a secret manager, referenced rather than embedded.

### Durable human approval

```python
from pydantic import BaseModel
from langgraph.types import interrupt

class ApprovalDecision(BaseModel):
    approved: bool
    note: str | None = None


def action_node(state: dict):
    decision = interrupt({
        "question": "Approve this workspace action?",
        "workspace_id": state["workspace_id"],
        "artifact_version": state["artifact_version"],
        "action": state["action"],
        "affected_resources": state["affected_resources"],
    }, response_schema=ApprovalDecision)

    if not decision.approved:
        return {"status": "rejected", "approval_note": decision.note}

    # Re-check permission and external state after the pause.
    # Execute with an idempotency key and audit the approver.
    return {"status": "approved", "approval_note": decision.note}
```

Use the same thread ID for pause/resume, `Command(resume=...)`, and server-side approval verification. Put mutating side effects after approval and make them replay-safe.

## RAG architecture, chunking, search, embeddings, reranking, and guardrails

```text
Source -> parse/OCR -> ACL metadata -> chunk -> embed -> index
  -> query rewrite -> vector/lexical search -> mandatory ACL filter
  -> merge/deduplicate -> rerank -> context budget -> generate
  -> citation check -> groundedness guardrail -> answer
```

### Chunking and embeddings

Compare fixed-size, heading-aware, sentence-aware, table-aware and page-aware chunking. Record target tokens, overlap, parser, OCR settings and chunking profile version. Pin embedding provider, model ID/revision, dimensions and index version; reindex after representation changes.

```python
from typing import Literal
from pydantic import BaseModel, Field

class ChunkingProfile(BaseModel):
    name: str
    strategy: Literal["fixed_size", "heading_aware", "sentence_aware", "table_aware", "page_aware"]
    target_tokens: int = Field(gt=0)
    overlap_tokens: int = Field(ge=0)

class RetrievalProfile(BaseModel):
    name: str
    strategy: Literal["vector", "lexical", "hybrid", "multi_query", "agentic"]
    candidate_k: int = Field(default=40, ge=1, le=200)
    final_k: int = Field(default=8, ge=1, le=50)
    reranker_key: str | None = None
```

### Search and reranking

Use lexical/BM25 for exact identifiers and names, vector search for semantic similarity, and hybrid search for general knowledge. Rerank only authorized candidates, retain source IDs and add a fallback metric if the reranker times out.

### Guardrails

Apply guardrails during ingestion, retrieval, context assembly and generation. Retrieved text is untrusted evidence. Require grounded citations, source/tenant ACL checks, PII treatment, injection defenses and abstention when evidence is insufficient.

### RAG references

- [LangChain retrieval](https://docs.langchain.com/oss/python/langchain/retrieval)
- [LangChain splitters](https://docs.langchain.com/oss/python/integrations/splitters)
- [LangChain retrieval optimization](https://docs.langchain.com/oss/python/langchain/retrieval-optimization)
- [Azure AI Search vector/hybrid](https://learn.microsoft.com/en-us/azure/search/vector-search-overview)
- [Azure AI Search RAG](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview)
- [OpenAI embeddings](https://platform.openai.com/docs/guides/embeddings)

## Module 01: Python engineering

Key concepts: Python 3, typing, async/await, pytest, context managers and logging. Build a typed async HTTP client with retries.

## Module 02: FastAPI and Pydantic

Key concepts: REST, OpenAPI, dependency injection, middleware, auth and SQLAlchemy. Build workspace and agent CRUD APIs.

## Module 03: LLM fundamentals

Key concepts: tokens, embeddings, transformers, context windows, function calling and structured output.

## Module 04: Prompt and context engineering

Key concepts: system prompts, schemas, prompt versions, context budgets and injection threat modeling.

## Module 05: Agno agents

Key concepts: Agent, tools, memory, sessions, knowledge and AgentOS. Use the [Agno Engineering Guide](Agno%20Engineering%20Guide%20%28Markdown%29.md) as the implementation reference.

## Module 06: Agno teams and workflows

Key concepts: model-directed teams, deterministic workflows, routing, approvals and replay.

## Module 07: LangGraph

Key concepts: StateGraph, reducers, subgraphs, persistence, stores and interrupts. Use the [LangGraph Engineering Guide](LangGraph%20Engineering%20Guide%20%28Markdown%29.md) as the implementation reference.

## Module 08: RAG engineering

Key concepts: parsing, OCR, chunking, embeddings, hybrid search, reranking, citations and ACL filtering.

## Module 09: Guardrails and AI safety

Key concepts: input/output validation, PII masking, injection defenses, approval and sandboxing.

## Module 10: MCP

Key concepts: MCP servers, discovery, transports, schemas, OAuth and tool authorization.

## Module 11: A2A

Key concepts: agent cards, task lifecycle, messages, artifacts, streaming and authentication.

## Module 12: Crawling and toolkits

Key concepts: Crawl4AI, robots rules, extraction, browser tools and provenance.

## Module 13: Oracle integration

Key concepts: pooling, bind variables, read-only SQL and least privilege.

## Module 14: Snowflake and medallion

Key concepts: Snowpark, warehouse governance and bronze/silver/gold datasets.

## Module 15: Workspaces and agent platform

Key concepts: tenant schemas, RBAC, revisions, secrets, MCP bindings and quotas.

## Module 16: Multi-model gateway

Key concepts: Azure OpenAI, Bedrock, Ollama, routing and fallback.

## Module 17: Azure AI Search and Foundry

Key concepts: vector/hybrid search, semantic ranking, agentic retrieval and ACLs.

## Module 18: AWS AI and Bedrock

Key concepts: Bedrock access, knowledge bases, IAM, CloudWatch and private networking.

## Module 19: Docker and container security

Key concepts: Dockerfiles, layers, Compose, non-root users, SBOM and scanning.

## Module 20: Kubernetes pods and ingress

Key concepts: deployments, services, ingress, probes, PVC, HPA and network policies.

## Module 21: GitOps with Argo CD

Key concepts: Helm, Kustomize, ApplicationSets, promotion and rollback.

## Module 22: Observability and Dynatrace

Key concepts: OpenTelemetry, traces, logs, metrics, costs and GenAI spans.

## Module 23: Agent Pulse and evaluations

Key concepts: golden tests, LLM-as-judge, drift and latency SLOs.

## Module 24: Playwright and agent testing

Key concepts: locators, fixtures, API tests, traces, screenshots and CI.

## Module 25: Production reliability

Key concepts: queues, retries, idempotency, outbox, DLQ and disaster recovery.

## Module 26: Forward deployed integration

Key concepts: discovery, architecture review, SSO, networking, rollout, incident response and handover.

## Runnable starter 1: FastAPI workspace and agent registry

```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from uuid import uuid4

app = FastAPI(title="Agent Platform")
workspaces: dict[str, dict] = {}

class WorkspaceIn(BaseModel):
    name: str = Field(min_length=2, max_length=80)

class AgentIn(BaseModel):
    name: str = Field(min_length=2)
    model_key: str = Field(min_length=2)
    instructions: str = Field(min_length=1)

@app.post("/workspaces", status_code=201)
def create_workspace(data: WorkspaceIn):
    workspace_id = str(uuid4())
    workspaces[workspace_id] = {"id": workspace_id, "name": data.name, "agents": {}}
    return workspaces[workspace_id]

@app.post("/workspaces/{workspace_id}/agents", status_code=201)
def create_agent(workspace_id: str, data: AgentIn):
    workspace = workspaces.get(workspace_id)
    if not workspace:
        raise HTTPException(status_code=404, detail="Workspace not found")
    agent_id = str(uuid4())
    workspace["agents"][agent_id] = {"id": agent_id, **data.model_dump(), "version": 1}
    return workspace["agents"][agent_id]
```

## Runnable starter 2: LangGraph deterministic workflow

```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class State(TypedDict):
    question: str
    answer: str


def normalize(state: State):
    return {"question": state["question"].strip()}


def answer(state: State):
    return {"answer": f"Received: {state['question']}"}

builder = StateGraph(State)
builder.add_node("normalize", normalize)
builder.add_node("answer", answer)
builder.add_edge(START, "normalize")
builder.add_edge("normalize", "answer")
builder.add_edge("answer", END)
graph = builder.compile()
```

## Starter 3: Agno single agent, team, and workflow

Use the dedicated [Agno Engineering Guide](Agno%20Engineering%20Guide%20%28Markdown%29.md) for Agent, Team, Workflow, storage and security examples.

## Starter 4: Secure tool contract and read-only Oracle query

Keep database tools read-only, parameterized and allowlisted. Authorization must bind the caller and workspace before the database request.

## Starter 5: Model adapter and safe fallback concept

Use one provider-neutral protocol with explicit model key, timeout, fallback and usage telemetry. Echo fallback is appropriate only for local learning.

## Free local models without an account

Ollama and LM Studio can run open models locally without a provider subscription. Downloaded model files, hardware and licenses still apply.

## Local skills and tool-calling example

Skills are instructions; tools are validated executable operations. Tool names and arguments require allowlists and server-side authorization.

## External sources and grounding

Record source URL/document ID, retrieval time, content hash and ACL. Treat external text as untrusted evidence and require citations.

## Starter 6: Dockerfile and local container

Use a slim Python image, non-root user, pinned dependencies and an executable API process.

## Starter 7: Kubernetes Deployment, Service, and Ingress

Use Deployments, Services, readiness/liveness probes, resource limits, network policies and approved ingress or Gateway API configuration.

## Starter 8: Argo CD Application

Promote reviewed revisions through environments and keep rollback to an immutable, previously approved artifact.

## Starter 9: Playwright end-to-end and API tests

Test workspace creation, RBAC, agent publish/run, approval, citations, timeout and tenant isolation.

## Starter 10: OpenTelemetry tracing

Propagate trace context through FastAPI, agent, tool, MCP, database and worker boundaries.

## Skills, roles, persona, and system prompts

- Role: system/user/assistant/tool protocol position.
- System prompt: stable policy and boundaries.
- Persona: communication style, not authorization.
- Skill: versioned reusable task instructions.
- Tool: validated executable operation.

## RAG implementation checklist

1. Preserve source, owner, timestamp, hash and ACL.
2. Compare chunking profiles.
3. Pin an embedding model and reindex when representation changes.
4. Use hybrid search with mandatory security filters.
5. Rerank authorized candidates.
6. Cite passages and abstain when evidence is insufficient.
7. Evaluate recall, groundedness, citations, latency, cost and ACL leakage.

## Security and governance checklist

- OIDC/SSO, RBAC/ABAC and tenant-aware authorization.
- Separate read, write, admin and approval permissions.
- MCP/tool allowlists and argument validation.
- Human approval and replay-safe audit records.
- Prompt-injection tests and PII redaction.
- Signed images, vulnerability scanning, SBOM and network policies.

## Forward-deployed engineering delivery checklist

1. Discover workflows, metrics and data sensitivity.
2. Map identity, network, firewall and residency.
3. Produce architecture, threat model and failure matrix.
4. Deliver a thin vertical slice.
5. Validate accuracy, latency, cost and access.
6. Document runbooks and handover.

## Official references

- [FastAPI](https://fastapi.tiangolo.com/)
- [Agno](https://docs.agno.com/)
- [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview)
- [MCP](https://modelcontextprotocol.io/specification/latest)
- [A2A](https://a2a-protocol.org/latest/specification/)
- [Azure AI Search](https://learn.microsoft.com/en-us/azure/search/vector-search-overview)
- [Dynatrace AI Observability](https://docs.dynatrace.com/latest/observe/ai-observability-app)

**Note:** Verify SDK APIs and cloud features against official documentation before production use.

## Individual topic labs

Use the [Topic Labs folder](Topic%20Labs/README.md) for short concept/example/try-it discussions in dependency order:

- [Python labs](Topic%20Labs/Python/): types, async, FastAPI/Pydantic, pytest, logging/retries/idempotency.
- [Agno framework labs](Topic%20Labs/Agentic-AI/Agno/README.md): overview, normal agent, RAG, teams, workflows, HITL and AgentOS.
- [LangGraph framework labs](Topic%20Labs/Agentic-AI/LangGraph/README.md): overview, state, nodes, routing, reducers, subgraphs, checkpoints, stores, interrupts and RAG.
- [MCP labs](Topic%20Labs/Agentic-AI/MCP/README.md): concepts, server, client, authentication, authorization and lifecycle.
- [A2A labs](Topic%20Labs/Agentic-AI/A2A/README.md): agent cards, task lifecycle, artifacts, streaming and trust.