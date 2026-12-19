# LangGraph Engineering Guide

**Purpose:** Build durable, inspectable, resumable agent workflows with explicit state, persistence and human approval.

## Contents

- [Learning hierarchy](#learning-hierarchy)
- [Prerequisites](#prerequisites)
- [1. Graph state](#1-graph-state)
- [2. Nodes, edges and routing](#2-nodes-edges-and-routing)
- [3. Reducers and subgraphs](#3-reducers-and-subgraphs)
- [4. Checkpointers and stores](#4-checkpointers-and-stores)
- [5. Interrupts and HITL](#5-interrupts-and-hitl)
- [6. Tool orchestration](#6-tool-orchestration)
- [7. RAG orchestration](#7-rag-orchestration)
- [8. Streaming and MCP/A2A](#8-streaming-and-mcpa2a)
- [9. Testing, recovery and observability](#9-testing-recovery-and-observability)
- [10. Deployment architecture](#10-deployment-architecture)
- [Lab sequence](#lab-sequence)
- [Official references](#official-references)
- [Video references](#video-references)

## Learning hierarchy

LangGraph follows FastAPI, LLM fundamentals, prompt engineering and an initial agent loop:

```text
State and TypedDict
  -> nodes and edges
  -> conditional routing
  -> reducers
  -> subgraphs
  -> checkpointers and stores
  -> interrupt/resume
  -> tool approval
  -> RAG workflow
  -> MCP/A2A boundaries
  -> streaming and observability
  -> durable deployment
```

Use LangGraph when execution control, replay, checkpointing and human approval need to be explicit. LangGraph does not itself establish authentication or authorization.

## Prerequisites

- Python 3.12+, FastAPI, Pydantic and async fundamentals.
- A provider-neutral model adapter.
- PostgreSQL for durable state in production.
- Server-side caller identity and workspace authorization.
- A replay-safe audit store for side effects.

## 1. Graph state

State is a shared typed contract. Prefer explicit fields and bounded input rather than untrusted arbitrary dictionaries.

```python
from typing import TypedDict, Literal

class ResearchState(TypedDict):
    workspace_id: str
    thread_id: str
    question: str
    candidate_context: list[str]
    answer: str
    status: Literal["draft", "needs_approval", "approved", "complete", "rejected"]
```

Do not place credentials or secrets in graph state/checkpoints unless encrypted storage and retention policies explicitly support it.

## 2. Nodes, edges and routing

```python
from langgraph.graph import StateGraph, START, END


def retrieve(state: ResearchState):
    # Perform authorized retrieval outside the model prompt boundary.
    return {"candidate_context": ["Approved passage"], "status": "draft"}


def generate(state: ResearchState):
    return {"answer": "Grounded answer", "status": "complete"}


def route(state: ResearchState):
    return END if state["answer"] else "generate"

builder = StateGraph(ResearchState)
builder.add_node("retrieve", retrieve)
builder.add_node("generate", generate)
builder.add_edge(START, "retrieve")
builder.add_edge("retrieve", "generate")
builder.add_edge("generate", END)
graph = builder.compile()
```

Graph edges should encode deterministic workflow policy. Model calls can generate data, but authorization and routing policy remain application code.

## 3. Reducers and subgraphs

Reducers control how parallel updates merge. Use reducers for message lists, evidence lists and parallel branches.

```python
from typing import Annotated, TypedDict
import operator

class ParallelState(TypedDict):
    evidence: Annotated[list[str], operator.add]
```

Subgraphs isolate reusable policy, but parent and child state contracts must be deliberate. Shared cross-thread application facts should use a Store rather than copying private state into subgraph checkpoints.

## 4. Checkpointers and stores

- **Checkpointer:** thread-scoped graph snapshots for conversation, recovery, pause/resume and time travel.
- **Store:** application-defined cross-thread data for preferences, facts or shared resources.
- **PostgreSQL:** durable production checkpointer/store option.
- **SQLite:** local development only.
- **MemorySaver:** temporary tests only.

```python
from langgraph.checkpoint.postgres import PostgresSaver

checkpointer = PostgresSaver.from_conn_string("postgresql://...")
checkpointer.setup()
```

Keep `thread_id` stable and under 255 characters. Prune checkpoints according to retention policy and use a unique run/artifact binding.

## 5. Interrupts and HITL

Use `interrupt()` for dynamic approvals, reviewed edits and missing human input. Keep interruption calls in a stable location; do not reorder or conditionally skip interrupt calls within a node.

```python
from pydantic import BaseModel
from langgraph.types import interrupt

class ApprovalDecision(BaseModel):
    approved: bool
    note: str | None = None


def approval_node(state: dict):
    decision = interrupt({
        "question": "Approve this action?",
        "workspace_id": state["workspace_id"],
        "artifact_revision": state["artifact_revision"],
        "action": state["action"],
        "resource": state["resource"],
    }, response_schema=ApprovalDecision)

    if not decision.approved:
        return {"status": "rejected", "approval_note": decision.note}
    return {"status": "approved", "approval_note": decision.note}
```

Resume with the same thread and `Command(resume=...)`.

Interrupt safety rules:

- Side effects before interrupt must be idempotent.
- Prefer separate nodes for approval and mutation.
- Re-read external state after a pause.
- Re-check workspace permissions and tool authorization.
- Verify the approver against server-side identity.
- Store approval and resume audit records separately.
- Do not run bare `try/except Exception` around `interrupt()`.
- Do not place function objects or unbounded class instances in interrupt payloads.

## 6. Tool orchestration

Tool calls may be inside LangGraph nodes or LangChain tools. MCP tools should be discovered, allowlisted and authorized at the application boundary.

```text
Graph node
  -> schema validate tool arguments
  -> authorize tenant/workspace/action
  -> inspect idempotency key
  -> run read-only tool
  -> interrupt before write/admin tool
  -> execute idempotent mutation
  -> append audit/tool observation
```

For retries, separate transient network errors from non-idempotent model/tool errors. Never silently retry an order, payment or delete operation unless the external system supports deduplication.

## 7. RAG orchestration

Implement RAG as explicit graph stages:

```text
Input validation
  -> authorization and source selection
  -> query rewrite
  -> vector retrieval
  -> lexical/BM25 retrieval
  -> hybrid merge
  -> ACL recheck
  -> reranking
  -> evidence sufficiency check
  -> grounded generation
  -> citation verification
  -> response guardrail
```

Use a bounded loop for query refinement. Store the graph state for the retry count and candidate source IDs; do not let the model decide ACL scope.

Chunking profiles:

- Fixed-size baseline for plain text.
- Heading-aware for manuals and policies.
- Sentence-aware for narrative content.
- Table-aware for structured reports.
- Page-aware for legal/report citations.

Embedding and reranking configuration must be versioned and recorded with the retrieval output.

## 8. Streaming and MCP/A2A

Stream tokens and state separately from interrupts. In current LangGraph streaming APIs, values stream mode can expose pending interrupts in the values payload. The UI should render approval data but never infer approval from text alone.

MCP boundaries:

- MCP host initiates a connection.
- MCP client communicates with servers.
- MCP server exposes resources/prompts/tools.
- Tool descriptions are untrusted metadata until reviewed.
- OAuth and service accounts remain application responsibilities.
- Expose only selected AgentOS/MCP tools needed by the caller.

A2A can connect independently deployed agents, but it is a separate protocol and identity boundary. Validate agent cards, task states, artifacts and authentication.

## 9. Testing, recovery and observability

Test:

- State transitions and reducer merge behavior.
- Interrupt before/after resume.
- Node replay and duplicate side effects.
- Checkpointer restart and thread isolation.
- Invalid resume values and parallel interrupt IDs.
- Access revocation during a pause.
- RAG citation and tenant isolation.
- MCP unavailable/slow/invalid output.
- Subgraph failure and rollback.

Traces should include thread ID, run ID, graph revision, node name, interrupt ID, approval result, tool identity, source IDs and external latency. Avoid raw credentials, secrets and sensitive prompts.

## 10. Deployment architecture

```text
Identity gateway -> FastAPI control plane -> LangGraph runtime
                                      -> PostgreSQL checkpoints
                                      -> long-term Store
                                      -> MCP tool gateway
                                      -> RAG index and reranker
                                      -> authorized databases
                                      -> worker/queue
                                      -> audit and OpenTelemetry
```

Production recommendations:

- Use a persistent PostgreSQL checkpointer.
- Assign one database/table namespace per trust domain where justified.
- Use unique thread IDs.
- Store interrupt/approval records durably.
- Limit graph payloads to JSON-serializable data.
- Add request timeouts, queue limits and checkpoint retention.
- Use separate read/write database roles.
- Sign/review graph artifact revisions before deployment.

## Lab sequence

1. Build a two-node typed graph.
2. Add conditional routing.
3. Add parallel reducers.
4. Add a subgraph.
5. Add SQLite checkpointing for local tests.
6. Add PostgreSQL checkpointing.
7. Add typed interrupt approval.
8. Resume from a restarted process.
9. Add an MCP read tool.
10. Add RAG retrieval and sufficiency gates.
11. Add a write tool behind approval and idempotency.
12. Add streaming, traces and evaluation.

## Official references

- [LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview)
- [LangGraph graph API](https://docs.langchain.com/oss/python/langgraph/graph-api)
- [LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence)
- [LangGraph checkpointers](https://docs.langchain.com/oss/python/langgraph/checkpointers)
- [LangGraph stores](https://docs.langchain.com/oss/python/langgraph/stores)
- [LangGraph interrupts/HITL](https://docs.langchain.com/oss/python/langgraph/interrupts)
- [LangGraph agentic RAG](https://docs.langchain.com/oss/python/langgraph/agentic-rag)
- [LangChain retrieval](https://docs.langchain.com/oss/python/langchain/retrieval)
- [MCP specification](https://modelcontextprotocol.io/specification/latest)
- [A2A specification](https://a2a-protocol.org/latest/specification/)

## Video references

- [LangGraph tutorial Tamil](https://www.youtube.com/watch?v=vVtzWXTv3vM)
- [LangGraph detailed Tamil](https://www.youtube.com/watch?v=rGwdC8s5HqQ)
- [LangGraph human approval](https://www.youtube.com/watch?v=zoobzteNxzY)
- [LangGraph agentic RAG tutorial](https://www.youtube.com/results?search_query=LangGraph+agentic+RAG+tutorial)
- [LangGraph MCP tutorial](https://www.youtube.com/results?search_query=LangGraph+MCP+server+tutorial)
- [LangGraph production deployment](https://www.youtube.com/results?search_query=LangGraph+production+deployment+PostgreSQL)
