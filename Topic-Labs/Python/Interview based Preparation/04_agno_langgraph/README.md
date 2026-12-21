# Python in Agno and LangGraph: Detailed Engineering Guide

## Architecture and responsibilities

Python provides functions, async coroutines, type annotations, validation models, exception handling, and dependency management. FastAPI exposes HTTP boundaries. Agno provides agents, teams, workflows, and an AgentOS runtime; LangGraph provides explicit state, nodes, edges, persistence, and orchestration. These are complementary rather than direct replacements.

| Concern | Agno | LangGraph |
|---|---|---|
| Primary unit | Agent, Team, Workflow | StateGraph nodes/edges/state |
| Control flow | Agent/tool loops and workflow steps | Explicit graph transitions, branches, loops |
| Serving | AgentOS supplies FastAPI runtime | Wrap compiled graph with FastAPI or use compatible serving platform |
| State | Agent/session/workflow storage via configured backends | Typed state and optional checkpointer |
| Best fit | Fast agent/team development and serving | Precise orchestration and checkpointed workflows |

## Agno: agent and AgentOS example (`agno_app.py`)

```python
from agno.agent import Agent
from agno.db.sqlite import SqliteDb
from agno.models.openai import OpenAIResponses
from agno.os import AgentOS

agent = Agent(
    id="support-agent",
    name="Support Agent",
    model=OpenAIResponses(id="gpt-5.4"),
    instructions="Answer support questions clearly and do not invent account details.",
)
agent_os = AgentOS(agents=[agent], db=SqliteDb(db_file="agents.db"))
app = agent_os.get_app()

if __name__ == "__main__":
    agent_os.serve(app="agno_app:app", reload=True)
```

Install: `pip install -U "agno[os]" openai`. Set `OPENAI_API_KEY` in your environment. This is a real model-backed example and may incur provider charges. The model ID is illustrative and must be supported by your account.

**Request path:** client -> AgentOS HTTP endpoint -> registered agent -> model/tool calls -> agent response. Configure database persistence, authorization, user isolation, and tracing according to deployment needs.

## LangGraph: deterministic graph (`graph_app.py`)

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END

class State(TypedDict):
    question: str
    answer: str

def normalize(state: State):
    return {"question": state["question"].strip()}

def answer(state: State):
    return {"answer": f"You asked: {state['question']}"}

builder = StateGraph(State)
builder.add_node("normalize", normalize)
builder.add_node("answer", answer)
builder.add_edge(START, "normalize")
builder.add_edge("normalize", "answer")
builder.add_edge("answer", END)
graph = builder.compile()

if __name__ == "__main__":
    print(graph.invoke({"question": "  Hello ", "answer": ""}))
```

Install: `pip install -U langgraph`. This example requires no LLM key.

**Request path:** client -> FastAPI route -> graph.invoke/ainvoke -> state updates from nodes -> HTTP response. Nodes should return updates rather than mutate shared state.

## FastAPI adapter for LangGraph (`langgraph_api.py`)

```python
from fastapi import FastAPI
from pydantic import BaseModel
from graph_app import graph

app = FastAPI()
class Prompt(BaseModel):
    question: str

@app.post("/ask")
async def ask(data: Prompt):
    result = await graph.ainvoke({"question": data.question, "answer": ""})
    return {"answer": result["answer"]}
```

Run: `uvicorn langgraph_api:app --reload`.

## Production scenario: multi-agent RAG service

1. HTTP receives tenant ID, request ID, and question; authenticate before agent execution.
2. Validate input size and select tenant-scoped knowledge sources.
3. Retrieval uses embeddings/vector search and returns source metadata; never cross tenant boundaries.
4. Agent or graph uses retrieved context; tools are explicitly allowlisted.
5. Store conversation state with per-user/session identifiers and retention policy.
6. Stream safe response chunks if needed; enforce timeouts and cancellation.
7. Record latency, token usage, tool errors, and trace IDs without logging secrets.
8. Evaluate answer grounding and refusal behavior with repeatable test datasets.

### Agno implementation choice

Use Agent for a single model/tool loop, Team when specialized agents collaborate, Workflow when stages are defined. Register with AgentOS to expose the service. Store sessions and runs using configured DB; use its runtime security options rather than assuming an HTTP endpoint is secure by default.

### LangGraph implementation choice

Represent the pipeline as `retrieve -> grade -> answer -> verify`, with conditional routing from `grade` back to retrieval (bounded attempts) or to answer. Define a typed state (`question`, `documents`, `attempts`, `answer`, `citations`). Add a checkpointer when resume/thread history is required; provide stable thread IDs and isolate users.

### Failure handling

- Retrieval empty: return insufficient-context result.
- Model timeout: bounded retry with backoff and overall deadline.
- Tool error: structured error state, no uncontrolled recursion.
- Duplicate request: idempotency key with persistent record.
- Human approval: pause/resume with durable state rather than holding an HTTP connection indefinitely.

## Interview discussion: differentiation

Agno's runtime can serve agents, teams and workflows through FastAPI. LangGraph gives explicit orchestration primitives and can be exposed through a separately authored FastAPI adapter. Do not confuse a graph's `compile()` with Python bytecode compilation. For asynchronous graph calls use `ainvoke`; avoid blocking the event loop with synchronous I/O in async endpoints.

Official references:
- https://docs.agno.com/agent-os/overview.md
- https://docs.agno.com/examples/agent-os/serving-workflows/basic
- https://docs.langchain.com/oss/python/langgraph/graph-api
- https://docs.langchain.com/oss/python/langgraph/graph-api-state
- https://fastapi.tiangolo.com/tutorial/dependencies/
