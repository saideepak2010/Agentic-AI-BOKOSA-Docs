# How FastAPI, Agno and LangGraph differ

| Concern | FastAPI | Agno | LangGraph |
|---|---|---|---|
| Main role | HTTP boundary | Agent/team/workflow SDK and runtime | Stateful graph orchestration |
| Core unit | Route and dependency | Agent, Team, Workflow, AgentOS | State, node, edge |
| Best for | APIs and validation | Tool-using agents and serving | Explicit branching and resumable flows |

**Example:** For a customer-support question, FastAPI receives and validates the request. Agno can coordinate an agent and tools; LangGraph can explicitly route retrieval, answer and approval nodes. Both require authentication and storage design.
