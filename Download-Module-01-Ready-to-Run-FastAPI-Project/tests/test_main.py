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
