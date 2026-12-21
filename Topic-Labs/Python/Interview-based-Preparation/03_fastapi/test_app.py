from fastapi.testclient import TestClient
from app import app

def test_lifecycle():
    with TestClient(app) as client:
        assert client.get("/health").json() == {"status": "ok"}
        created = client.post("/items", headers={"x-api-key":"demo-key"}, json={"name":"book","price":12})
        assert created.status_code == 201
        item_id = created.json()["id"]
        assert client.get(f"/items/{item_id}").json()["name"] == "book"
        assert client.post("/items", json={"name":"bad","price":-1}).status_code == 422
