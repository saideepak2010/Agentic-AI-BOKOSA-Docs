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
