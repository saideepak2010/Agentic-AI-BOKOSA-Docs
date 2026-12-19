# Module 01: Python + FastAPI | Copy-Paste Execution Playbook

**Track:** Enterprise Agentic AI Platform | **Level:** Foundation | **Environment:** Windows PowerShell, VS Code, Python 3.12+ | **Cost:** Local/free.

## Contents

- [Outcome](#outcome)
- [Prerequisites](#prerequisites)
- [Step 1: Create project directory](#step-1-create-project-directory)
- [Step 2: Create isolated Python environment](#step-2-create-isolated-python-environment)
- [Step 3: Inspect the files](#step-3-inspect-the-files)
- [Step 4: Start the API](#step-4-start-the-api)
- [Step 5: Create a workspace and agent](#step-5-create-a-workspace-and-agent)
- [Step 6: Run tests](#step-6-run-tests)
- [Step 7: Understand the Python concepts](#step-7-understand-the-python-concepts)
- [Step 8: Troubleshooting](#step-8-troubleshooting)
- [Step 9: Extend it yourself](#step-9-extend-it-yourself)
- [Completion checklist](#completion-checklist)
- [Important production limitations](#important-production-limitations)
- [Sources and learning videos](#sources-and-learning-videos)
- [Full copy-paste source: app/main.py](#full-copy-paste-source-appmainpy)
- [Full copy-paste tests: tests/test_main.py](#full-copy-paste-tests-teststestmainpy)
- [requirements.txt](#requirementstxt)

## Outcome
Run a working FastAPI backend that creates workspaces and agent definitions, inspect OpenAPI docs, and run automated tests. No paid LLM API is required. This is a learning prototype, not a production-ready multi-tenant service.

## Prerequisites
1. Install Python 3.12 or later from https://www.python.org/downloads/ and enable Python on PATH.
2. Install VS Code from https://code.visualstudio.com/.
3. Open **PowerShell** and check:

```powershell
py --version
py -m pip --version
```

If `py` is unavailable, use `python` instead in the following commands.

## Step 1: Create project directory

```powershell
mkdir D:\agentic-ai-lab
cd D:\agentic-ai-lab
mkdir module01-fastapi
cd module01-fastapi
```

Extract `Module_01_FastAPI_Starter_Source.zip` **inside** `D:\agentic-ai-lab\module01-fastapi`. You should see `app`, `tests`, `requirements.txt`, and `README.md` directly in that folder, not nested under another folder.

## Step 2: Create isolated Python environment

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade pip
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Using `.venv\Scripts\python.exe` avoids PowerShell execution-policy problems. Do not commit `.venv` to Git.

## Step 3: Inspect the files

```text
module01-fastapi/
  app/
    __init__.py
    main.py
  tests/
    test_main.py
  requirements.txt
  README.md
```

`app/main.py` defines the health endpoint, workspace creation and lookup, and agent creation. `tests/test_main.py` checks valid and invalid requests. The full source is in the ZIP and is reproduced below for easy copying.

## Step 4: Start the API

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Keep this terminal running. Open:
- http://127.0.0.1:8000/health (expect `{"status":"ok"}`)
- http://127.0.0.1:8000/docs (interactive API)
- http://127.0.0.1:8000/openapi.json (machine-readable schema)

## Step 5: Create a workspace and agent

Open a **second** PowerShell window in the project directory:

```powershell
$workspace = Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8000/workspaces -ContentType 'application/json' -Body '{"name":"Learning Workspace"}'
$workspace
$body = @{name='Research Agent'; instructions='Answer using evidence'; model_key='demo'} | ConvertTo-Json
$agent = Invoke-RestMethod -Method Post -Uri "http://127.0.0.1:8000/workspaces/$($workspace.id)/agents" -ContentType 'application/json' -Body $body
$agent
Invoke-RestMethod -Method Get -Uri "http://127.0.0.1:8000/workspaces/$($workspace.id)"
```

Expected: the workspace has a generated UUID; the agent response includes a generated UUID, `version: 1`, and `model_key: demo`. No model is called yet.

## Step 6: Run tests

Stop the server with Ctrl+C if you want, then run:

```powershell
.\.venv\Scripts\python.exe -m pytest -q
```

Expected: **3 tests pass** (health, workspace/agent lifecycle, and error handling).

## Step 7: Understand the Python concepts

- `dict[str, dict]` is a type annotation for the in-memory store.
- `BaseModel` and `Field` validate JSON request payloads.
- `@app.post` and `@app.get` register HTTP endpoints.
- `HTTPException` returns a controlled 404 error.
- `uuid4()` generates unique identifiers.
- `**payload.model_dump()` expands validated model fields into a dictionary.
- `def` is sufficient here because the handlers do no asynchronous I/O. Later modules use `async def` for non-blocking network/database calls.
- `TestClient` exercises endpoints without starting a real network server.

## Step 8: Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| `py` not recognized | Python launcher missing | Reinstall Python with launcher, or replace `py` with `python` |
| `No module named fastapi` | Dependencies installed to another interpreter | Re-run pip through `.venv\Scripts\python.exe` |
| `Could not import module app.main` | Wrong working directory or missing `app` folder | Run commands from `module01-fastapi` |
| Port 8000 already in use | Another local server running | Stop it or change `--port 8001` and adjust URLs |
| HTTP 422 | Invalid JSON or too-short name | Check request body against `/docs` schema |
| HTTP 404 | Unknown workspace ID | Use ID returned by POST |
| Tests cannot import `app` | Running outside project root | `cd` into project root and use `python -m pytest` |

## Step 9: Extend it yourself

1. Add `GET /workspaces` and return a list of workspaces.
2. Add `DELETE /workspaces/{workspace_id}` and a matching test.
3. Add `status` to agent definitions (`draft`, `published`).
4. Add an endpoint to update an agent and increment its version.
5. Replace the in-memory store with PostgreSQL in a later module.

## Completion checklist

- [ ] Python and pip version commands work.
- [ ] `/health` returns JSON.
- [ ] `/docs` displays endpoints.
- [ ] Workspace and agent POST requests succeed.
- [ ] Three tests pass.
- [ ] You can explain request validation and HTTP status codes.

## Important production limitations

This starter has no authentication, persistent database, tenant isolation, authorization, rate limits, secret management, or audit log. **Do not expose it to the internet or store sensitive information.** Those are explicit later learning milestones.

## Sources and learning videos

- Official Python virtual environments: https://docs.python.org/3/library/venv.html
- Official FastAPI tutorial: https://fastapi.tiangolo.com/tutorial/
- Official FastAPI testing: https://fastapi.tiangolo.com/tutorial/testing/
- Tamil FastAPI tutorial: https://www.youtube.com/watch?v=DRPpaFNpS-8
- Tamil Python course search: https://www.youtube.com/results?search_query=python+full+course+tamil

## Full copy-paste source: `app/main.py`

```python
from uuid import uuid4
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="Agent Platform Foundation", version="0.1.0")
workspaces: dict[str, dict] = {}

class WorkspaceCreate(BaseModel):
    name: str = Field(min_length=2, max_length=80)

class AgentCreate(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    instructions: str = Field(min_length=1, max_length=2000)
    model_key: str = Field(default="demo", min_length=1)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/workspaces", status_code=201)
def create_workspace(payload: WorkspaceCreate):
    identifier = str(uuid4())
    workspaces[identifier] = {"id": identifier, "name": payload.name, "agents": {}}
    return {"id": identifier, "name": payload.name}

@app.get("/workspaces/{workspace_id}")
def get_workspace(workspace_id: str):
    workspace = workspaces.get(workspace_id)
    if workspace is None:
        raise HTTPException(status_code=404, detail="Workspace not found")
    return workspace

@app.post("/workspaces/{workspace_id}/agents", status_code=201)
def create_agent(workspace_id: str, payload: AgentCreate):
    workspace = workspaces.get(workspace_id)
    if workspace is None:
        raise HTTPException(status_code=404, detail="Workspace not found")
    identifier = str(uuid4())
    agent = {"id": identifier, **payload.model_dump(), "version": 1}
    workspace["agents"][identifier] = agent
    return agent
```

## Full copy-paste tests: `tests/test_main.py`

```python
from fastapi.testclient import TestClient
from app.main import app, workspaces

client = TestClient(app)

def setup_function():
    workspaces.clear()

def test_health():
    assert client.get("/health").json() == {"status": "ok"}

def test_create_workspace_and_agent():
    response = client.post("/workspaces", json={"name": "Demo Team"})
    assert response.status_code == 201
    workspace_id = response.json()["id"]
    response = client.post(f"/workspaces/{workspace_id}/agents", json={"name": "Helper", "instructions": "Be accurate"})
    assert response.status_code == 201
    assert response.json()["version"] == 1
    assert len(client.get(f"/workspaces/{workspace_id}").json()["agents"]) == 1

def test_validation_and_not_found():
    assert client.post("/workspaces", json={"name": "x"}).status_code == 422
    assert client.get("/workspaces/missing").status_code == 404
```

## `requirements.txt`

```text
fastapi>=0.115,<1
uvicorn>=0.30,<1
pydantic>=2,<3
pytest>=8,<10
httpx>=0.27,<1
```
