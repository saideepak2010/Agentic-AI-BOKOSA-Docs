# Agentic AI Forward-Deployed Integration Engineer | Learning Playbook

**Audience:** Experienced frontend/technical lead expanding into Python, enterprise agentic AI, and platform engineering.  
**Outcome:** Design and ship a secure, multi-tenant agent platform with RAG, agent teams, workflows, MCP/A2A, integrations, GitOps, and production observability.

## How to use
Follow the modules in order, but build one evolving capstone. Every module has a concrete deliverable. **Language** is the spoken language verified from video metadata when a specific video/playlist is linked. **Tamil search** / **English search** are discovery links, not verified videos; choose a suitable video and check its audio before watching. Avoid interpreting the search link as a confirmed channel.

## Contents

- [How to use](#how-to-use)
- [Course map and YouTube references](#course-map-and-youtube-references)
- [Additional verified Tamil videos](#additional-verified-tamil-videos)
- [Learning sequence and checkpoints](#learning-sequence-and-checkpoints)
- [Platform implementation lab: RBAC, artifacts, integrations, HITL, and RAG](#platform-implementation-lab-rbac-artifacts-integrations-hitl-and-rag)
- [Capstone: Dynamic multi-tenant agent platform](#capstone-dynamic-multi-tenant-agent-platform)
- [Terminology requiring clarification](#terminology-requiring-clarification)
- [Primary references](#primary-references)
- [Agno and LangGraph reference guides](#agno-and-langgraph-reference-guides)
- [84-Day learning calendar](#84-day-learning-calendar)

## Agno and LangGraph reference guides

Follow the framework hierarchy below. The [Agno Engineering Guide](Agno%20Engineering%20Guide%20%28Markdown%29.md) / [Agno PDF](Agno%20Engineering%20Guide%20%28PDF%29.pdf) covers Agents, Teams, Workflows, AgentOS, storage, security and MCP. The [LangGraph Engineering Guide](LangGraph%20Engineering%20Guide%20%28Markdown%29.md) / [LangGraph PDF](LangGraph%20Engineering%20Guide%20%28PDF%29.pdf) covers StateGraph, reducers, subgraphs, checkpointers, stores, interrupts and durable approval workflows.

```text
Python + FastAPI
  -> LLM + prompt/context engineering
  -> Agno Agent
  -> Agno tools, database and MCP
  -> Agno Teams / Workflows
  -> LangGraph state and routing
  -> LangGraph persistence and HITL
  -> RAG + reranking + guardrails
  -> workspace RBAC and spec versioning
  -> deployment and observability
```

## 84-Day learning calendar

Use the [84-Day Learning Calendar](Agentic%20AI%2084-Day%20Learning%20Calendar%20%28Markdown%29.md) for the daily beginner-to-advanced sequence or open the [interactive Jira-style planner](Agentic%20AI%20Learning%20Planner.html). The PDF companion is [84-Day Learning Calendar PDF](Agentic%20AI%2084-Day%20Learning%20Calendar%20%28PDF%29.pdf).

## Course map and YouTube references

| ID | Topic | Core learning points | Hands-on outcome | Language | YouTube reference |
|---|---|---|---|---|---|
| 01 | Python engineering | Python 3, typing, async/await, asyncio, generators, decorators, context managers, pytest, uv, logging | Build typed async HTTP client with retries | Tamil | [Watch / search](https://www.youtube.com/results?search_query=python+full+course+tamil) |
| 02 | FastAPI and Pydantic | REST, OpenAPI, dependency injection, middleware, streaming, SSE, WebSockets, auth, SQLAlchemy, migrations | Workspace and agent CRUD API | Tamil | [Watch / search](https://www.youtube.com/watch?v=DRPpaFNpS-8) |
| 03 | LLM fundamentals | Tokens, embeddings, transformers, inference, temperature, context windows, function calling, structured output, caching | Provider-neutral model gateway | Tamil search | [Watch / search](https://www.youtube.com/results?search_query=LLM+generative+AI+tamil+tutorial) |
| 04 | Prompt and context engineering | System prompts, structured schemas, prompt versioning, context budgets, injection threat modeling | Versioned prompt templates | Tamil search | [Watch / search](https://www.youtube.com/results?search_query=prompt+engineering+tamil+LLM) |
| 05 | Agno agents | Agent, tools, memory, sessions, knowledge, AgentOS, registry and runtime | Create single tool-enabled agent | English search | [Watch / search](https://www.youtube.com/results?search_query=Agno+agent+framework+tutorial) |
| 06 | Agno teams and workflows | Team coordination, routing, parallel steps, deterministic workflows, approvals | Researcher/reviewer team | English search | [Watch / search](https://www.youtube.com/results?search_query=Agno+teams+workflows+tutorial) |
| 07 | LangGraph | StateGraph, nodes, edges, reducers, persistence, interrupts, subgraphs, checkpointing | Durable approval graph | Tamil | [Watch / search](https://www.youtube.com/watch?v=vVtzWXTv3vM) |
| 08 | RAG engineering | Parsing, OCR, chunking, embeddings, hybrid retrieval, reranking, citations, ACL filtering, evaluation | Tenant-scoped knowledge assistant | Tamil search | [Watch / search](https://www.youtube.com/results?search_query=RAG+chatbot+tamil+tutorial) |
| 09 | Guardrails and AI safety | Input/output validation, policy engine, PII masking, injection defenses, human approval, sandboxing | Adversarial test suite | English search | [Watch / search](https://www.youtube.com/results?search_query=LLM+guardrails+python+tutorial) |
| 10 | MCP | Tool servers, discovery, transports, schemas, OAuth, gateway, tool authorization | Expose safe search tool over MCP | Tamil search | [Watch / search](https://www.youtube.com/results?search_query=MCP+server+tutorial+tamil) |
| 11 | A2A | Agent cards, task lifecycle, messages, artifacts, streaming, authentication | Connect two independently deployed agents | English search | [Watch / search](https://www.youtube.com/results?search_query=A2A+protocol+python+tutorial) |
| 12 | Crawling and toolkits | Crawl4AI, robots rules, extraction, browser tools, rate limits, provenance | Web ingestion pipeline | English search | [Watch / search](https://www.youtube.com/results?search_query=Crawl4AI+tutorial) |
| 13 | Oracle integration | python-oracledb, pooling, bind variables, read-only SQL, transactions, least privilege | Read-only enterprise data tool | English search | [Watch / search](https://www.youtube.com/results?search_query=python+oracledb+fastapi+tutorial) |
| 14 | Snowflake and medallion | Snowflake connector, Snowpark, warehouse governance, bronze/silver/gold pipelines, CDC | Data retrieval with curated gold tables | English search | [Watch / search](https://www.youtube.com/results?search_query=Snowflake+Snowpark+medallion+architecture+tutorial) |
| 15 | Workspaces and agent platform | Tenant/workspace/project schemas, agent definitions, revisions, secrets references, RBAC, quotas | Dynamic agent catalog API | English search | [Watch / search](https://www.youtube.com/results?search_query=multi+tenant+SaaS+FastAPI+architecture) |
| 16 | Multi-model gateway | Azure OpenAI, Bedrock, local Ollama, fallback, routing, model capability registry, token budgets | Route by cost and capability | English search | [Watch / search](https://www.youtube.com/results?search_query=LiteLLM+model+gateway+tutorial) |
| 17 | Azure AI Search and Foundry | Indexes, vector and hybrid retrieval, semantic ranking, agentic retrieval, identity, ACLs | Azure-backed RAG agent | English search | [Watch / search](https://www.youtube.com/results?search_query=Azure+AI+Search+RAG+python+tutorial) |
| 18 | AWS AI and Bedrock | Bedrock model access, knowledge bases, agents/AgentCore, IAM, CloudWatch, private networking | AWS-backed model adapter | English search | [Watch / search](https://www.youtube.com/results?search_query=Amazon+Bedrock+agents+python+tutorial) |
| 19 | Docker and container security | Dockerfiles, layers, multi-stage builds, Compose, non-root users, SBOM, image scanning | Containerize FastAPI and worker | Tamil search | [Watch / search](https://www.youtube.com/results?search_query=Docker+tutorial+tamil) |
| 20 | Kubernetes pods and ingress | Deployments, pods, services, ingress/Gateway API, probes, ConfigMaps, Secrets, PVC, HPA, network policies | Deploy API, worker, and ingress | Tamil search | [Watch / search](https://www.youtube.com/results?search_query=Kubernetes+tutorial+tamil) |
| 21 | GitOps with Argo CD | Helm, Kustomize, ApplicationSets, sync policies, environment promotion, rollbacks | Git-driven agent deployment | Tamil search | [Watch / search](https://www.youtube.com/results?search_query=ArgoCD+GitOps+tamil) |
| 22 | Observability and Dynatrace | OpenTelemetry, traces, logs, metrics, GenAI spans, costs, token usage, Dynatrace AI Observability | Trace agent-to-tool-to-database | English search | [Watch / search](https://www.youtube.com/results?search_query=Dynatrace+AI+observability+OpenTelemetry+tutorial) |
| 23 | Agent Pulse and evaluations | AgentPulse name/product verification, evaluation datasets, golden tests, LLM-as-judge, drift, latency SLOs | Continuous agent quality dashboard | English search | [Watch / search](https://www.youtube.com/results?search_query=agent+evaluation+observability+dashboard+tutorial) |
| 24 | Playwright and agent testing | TypeScript Playwright, locators, fixtures, API tests, traces, screenshots, MCP browser automation, CI | End-to-end workspace and chat tests | Tamil | [Watch / search](https://www.youtube.com/playlist?list=PLTrPQ-H0iyI4) |
| 25 | Production reliability | Queues, Redis, Celery/Temporal, retries, idempotency, outbox, DLQ, rate limiting, backups, disaster recovery | Resumable long-running jobs | English search | [Watch / search](https://www.youtube.com/results?search_query=Temporal+python+durable+workflows+tutorial) |
| 26 | Forward deployed integration | Discovery, architecture reviews, customer data mapping, SSO, networking, rollout, incident response, handover | Customer integration runbook and demo | English search | [Watch / search](https://www.youtube.com/results?search_query=forward+deployed+engineer+AI+integration) |

## Additional verified Tamil videos
- [FastAPI Tamil, code Solve execute](https://www.youtube.com/watch?v=H6G3i2Ocg3Y) (Tamil)
- [FastAPI + Angular, Saral AI Tech](https://www.youtube.com/watch?v=JBTMTW1J2HQ) (Tamil)
- [LangGraph human approval, Saral AI Tech](https://www.youtube.com/watch?v=zoobzteNxzY) (Tamil audio may be auto-dubbed)
- [LangGraph detailed Tamil, AI with Sabari](https://www.youtube.com/watch?v=rGwdC8s5HqQ) (Tamil)
- [Playwright MCP, Vigneswaran Dev](https://www.youtube.com/watch?v=oVP0cdWUFGo) (Tamil)
- [Playwright Tamil series](https://www.youtube.com/playlist?list=PLTrPQ-H0iyI4) (Tamil)

## Learning sequence and checkpoints
1. **Foundation:** 01-04. Ship a typed FastAPI service with tests and a model adapter.
2. **Agent development:** 05-11. Ship single agents, teams, durable graphs, retrieval, MCP and A2A.
3. **Enterprise integrations:** 12-18. Connect governed tools, Oracle/Snowflake, Azure and AWS.
4. **Deployment:** 19-23. Deploy through Docker/Kubernetes/Argo CD with tracing and evaluations.
5. **Testing and customer delivery:** 24-26. Automate UI/API/agent tests and write a customer integration runbook.

## Capstone: Dynamic multi-tenant agent platform
**Suggested components:** Angular admin console; FastAPI control plane; PostgreSQL agent/workspace catalog; Redis queue; Agno AgentOS or custom execution adapters; LangGraph for durable approval flows; RAG retriever backed by Azure AI Search or local vector DB; MCP tool gateway; A2A external agent bridge; Oracle/Snowflake read-only connectors; OpenTelemetry; Dynatrace; Docker; Kubernetes; Helm; Argo CD.

**Acceptance checklist:** Tenant isolation; versioned agents; model routing; audit logs; approvals; least-privilege tools; retrieval citations; replayable jobs; Playwright tests; deployment rollback; trace correlation; cost budgets; security review; handover documents.

## Terminology requiring clarification
- **Medally:** interpreted as *medallion architecture* (bronze/silver/gold) for data pipelines, not a verified product named Medally.
- **Agent Pulse:** treated as a possible product or internal monitoring name, not asserted as a specific vendor integration. Verify the exact product/API before implementation.
- **Dynatrice:** interpreted as **Dynatrace**.
- **Forward deployed integration:** practical customer-facing architecture, integration, deployment, and support skills, not a vendor-specific certification.

## Primary references
- Agno: https://docs.agno.com/
- LangGraph: https://docs.langchain.com/oss/python/langgraph/overview
- MCP: https://modelcontextprotocol.io/specification/latest
- A2A: https://a2a-protocol.org/latest/specification/
- Argo CD: https://argo-cd.readthedocs.io/en/stable/
- Azure RAG: https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview
- Dynatrace: https://docs.dynatrace.com/latest/observe/ai-observability-app
- Playwright: https://playwright.dev/docs/intro

**Cost note:** Start with local Docker/Kubernetes, a local model where suitable, and a local database. Cloud services and some commercial observability features may incur charges; check pricing before provisioning.

## Platform implementation lab: RBAC, artifacts, integrations, HITL, and RAG

### 1. Workspace RBAC and groups

Build a workspace permission model in which enterprise groups map to workspace roles:

| Group role | Read | Write | Execute/publish | Integration admin |
|---|---|---|---|---|
| Viewer | Yes | No | No | No |
| Editor | Yes | Draft artifacts | Test only | No |
| Operator | Yes | Limited operations | Execute published artifacts | No |
| Integrator | Yes | Integration configuration | Integration tests | MCP/tools/source configuration |
| Workspace Admin | Yes | All | Publish, promote, rollback | All integration and member settings |

Use atomic permissions such as `spec.publish`, `artifact.write`, `run.execute`, `integration.configure`, `approval.approve`, and `rag.index`. Resolve the workspace ID and groups from authenticated server-side identity. Never accept `workspace_id`, roles, or tenant ID as proof of authorization from the request body.

Implementation acceptance tests:

1. Viewer cannot modify a draft or run an agent.
2. Editor can create a draft but cannot publish it.
3. Operator can execute only published revisions.
4. Integrator can configure an MCP server but cannot grant workspace membership.
5. Workspace Admin can assign roles and rollback an approved revision.
6. A user removed from a group loses access on the next request.
7. A service account cannot inherit a human user's workspace role.

Reference: [Agno authentication and authorization](https://docs.agno.com/features/security-and-auth).

### 2. Artifact lifecycle and spec versioning

For agents, prompts, graphs, tools, RAG profiles, and guardrail policies, implement immutable revisions:

```text
Draft -> Review -> Approved -> Published -> Deprecated -> Retired
             \-> Rejected
```

Every revision should have an artifact ID, monotonically increasing version, canonical JSON, content hash, creator, status, reviewer, source commit, validation report, and timestamps. Publishing must be atomic and auditable. Rollback selects a previously approved immutable revision; it must not silently rewrite current content.

Starter model:

```python
from datetime import datetime, UTC
from typing import Literal, Any
from pydantic import BaseModel, Field

class SpecRevision(BaseModel):
    artifact_id: str
    version: int = Field(gt=0)
    status: Literal["draft", "review", "approved", "published", "deprecated", "rejected", "retired"]
    spec: dict[str, Any]
    content_hash: str
    created_by: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class RevisionCreate(BaseModel):
    artifact_id: str
    spec: dict[str, Any]


class PublishRequest(BaseModel):
    revision_id: str
    source_commit: str
    validation_report_id: str
```

The table key should be `(artifact_id, version)`. A separate table should hold the current published revision per workspace and artifact. Never allow two concurrent publishes to share the same new version or produce a diverging published pointer.

References:

- [Agno component and Studio storage](https://docs.agno.com/features/storage)
- [Agno component APIs](https://docs.agno.com/features/api)
- [GitOps deployment and promotion](https://argo-cd.readthedocs.io/en/stable/)

### 3. Workspace databases, MCP servers, tools, and external sources

In workspace settings, let an administrator choose:

- Agno database binding for sessions, runs, memory, knowledge and platform records.
- LangGraph PostgreSQL checkpointer or a local SQLite checkpointer for development.
- Optional LangGraph Store for cross-thread user preferences or shared facts.
- MCP servers with transport, endpoint, OAuth/service-account reference, and allowed tool names.
- Internal tools with read, write, or admin risk levels.
- External source domains and credential references.
- Embedding model, reranker, chunking profile, search profile, retention, and quota settings.

```python
from typing import Literal
from pydantic import AnyHttpUrl, BaseModel, Field

class DatabaseBinding(BaseModel):
    provider: Literal["agno_postgres", "langgraph_postgres", "langgraph_sqlite"]
    reference: str
    purpose: Literal["sessions", "checkpoints", "memory", "knowledge", "audit"]

class MCPBinding(BaseModel):
    server_id: str
    transport: Literal["streamable_http", "stdio", "sse"]
    endpoint: AnyHttpUrl | None = None
    allowed_tools: list[str]
    read_only: bool = True

class ToolBinding(BaseModel):
    tool_id: str
    risk: Literal["read", "write", "admin"]
    requires_hitl: bool = False

class WorkspaceRuntimeConfig(BaseModel):
    workspace_id: str
    databases: list[DatabaseBinding]
    mcp_servers: list[MCPBinding]
    tools: list[ToolBinding]
    embedding_model_key: str
    reranker_model_key: str | None = None
    chunking_profile: str
    search_profile: str
```

LangGraph's checkpointer provides thread-scoped state and HITL continuity; a Store adds cross-thread application data. Agno sessions and runs may use the same or a separate database. Use multiple database IDs only when isolation or retention requirements justify separate stores.

MCP configuration should default to explicit tool allowlists. Server discovery is not permission. OAuth, bearer credentials, scopes, endpoint allowlists, argument schemas, and resource ACLs remain part of application authorization.

References:

- [Agno storage and database configuration](https://docs.agno.com/features/storage)
- [Agno MCP server and MCP client](https://docs.agno.com/features/mcp-server)
- [MCP specification](https://modelcontextprotocol.io/specification/latest)
- [LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence)
- [LangGraph interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

### 4. Human-in-the-loop orchestration

Any tool that sends an email, moves money, changes production, deletes data, grants access, or causes external side effects should pause with a typed approval request.

```python
from pydantic import BaseModel
from langgraph.types import interrupt

class ApprovalDecision(BaseModel):
    approved: bool
    note: str | None = None


def write_action_node(state: dict):
    decision = interrupt({
        "question": "Approve this action?",
        "workspace_id": state["workspace_id"],
        "artifact_version": state["artifact_version"],
        "action": state["action"],
        "resource": state["resource"],
        "expected_effect": state["expected_effect"],
    }, response_schema=ApprovalDecision)

    if not decision.approved:
        return {"status": "rejected", "note": decision.note}

    # Re-check the caller's workspace role and tool authorization.
    # Re-read the external resource before the mutation.
    # Use an idempotency key and record the approver's identity.
    return {"status": "approved", "note": decision.note}
```

Resume with the same thread ID and a typed `Command(resume=...)`. Keep approval records separate from the resume payload, and check the original run and artifact revision during resume. Do not place a non-idempotent side effect before `interrupt()`: the node may re-run from the beginning after resuming.

Recommended test cases:

- Approve and execute exactly once.
- Reject and execute nothing.
- Resume after process restart using a durable checkpointer.
- Remove approver permission while paused; verify the action is blocked.
- Change the action or target after approval; require a fresh approval.
- Submit a replayed approval; verify it cannot execute twice.
- Test parallel interrupts and resume every interrupt by its ID.

### 5. RAG chunking and search strategy lab

Build a versioned RAG profile with explicit settings:

```python
from typing:
