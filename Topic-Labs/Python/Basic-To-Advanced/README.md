# Python to FastAPI, Agno and LangGraph: Learning Course

**Start here.** Read modules in numeric order. Each has 10 lessons, plain-English explanations, examples and practice work. Python 3.11+ recommended.

Setup: `python -m venv .venv`; activate it; `python -m pip install -U pip`. For APIs install `fastapi[standard] httpx`; for LangGraph install `langgraph`; for Agno install `agno[os] openai`.

- [01_FOUNDATIONS](./01_FOUNDATIONS/README.md): 10 lessons
- [02_COLLECTIONS](./02_COLLECTIONS/README.md): 10 lessons
- [03_INTERMEDIATE](./03_INTERMEDIATE/README.md): 10 lessons
- [04_ADVANCED](./04_ADVANCED/README.md): 10 lessons
- [05_FASTAPI](./05_FASTAPI/README.md): 10 lessons
- [06_AGNO](./06_AGNO/README.md): 10 lessons
- [07_LANGGRAPH](./07_LANGGRAPH/README.md): 10 lessons
- [08_RAG_MCP_ARCHITECTURE](./08_RAG_MCP_ARCHITECTURE/README.md): 10 lessons

## Project roadmap

1. Expense tracker with JSON storage.
2. Log analyzer with tests.
3. FastAPI CRUD service with SQLite.
4. Agno AgentOS tool-backed assistant.
5. LangGraph support flow with routing and checkpointing.
6. Tenant-safe RAG service with evaluation.

## Official documentation and recent guidance

- Python: https://docs.python.org/3/tutorial/
- FastAPI modular apps: https://fastapi.tiangolo.com/tutorial/bigger-applications/
- FastAPI dependencies: https://fastapi.tiangolo.com/tutorial/dependencies/
- Agno AgentOS: https://docs.agno.com/agent-os/overview
- Agno teams: https://docs.agno.com/agent-os/studio/teams.md
- LangGraph Graph API: https://docs.langchain.com/oss/python/langgraph/graph-api
- LangGraph persistence: https://docs.langchain.com/oss/python/langgraph/persistence
- LangGraph interrupts: https://docs.langchain.com/oss/python/langgraph/interrupts
- LangGraph streaming: https://docs.langchain.com/oss/python/langgraph/streaming

Framework APIs can change. The examples target current documented patterns, but framework-specific examples require matching installed versions. In-memory examples are learning demos, not production deployments.
