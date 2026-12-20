---
title: Pytest and Fixture Strategy
permalink: /Topic-Labs/Python/04-Pytest-and-Fixtures/
parent: /Topic-Labs/Python/
---
# Pytest and Fixture Strategy

## Concepts

Test request validation, authorization, external failures and side-effect boundaries. Use fixtures to isolate state and replace external services.

## Example

```python
import pytest
from fastapi.testclient import TestClient
from main import app

@pytest.fixture
def client():
    return TestClient(app)


def test_invalid_workspace(client):
    response = client.post("/workspaces/demo", json={"name": "x"})
    assert response.status_code == 422


def test_valid_workspace(client):
    response = client.post("/workspaces/demo", json={"name": "Demo"})
    assert response.status_code in (201, 409)
```

## Try it

```powershell
pip install pytest httpx
pytest -q
```

## Acceptance checks

- No test depends on shared real customer data.
- External calls are mocked.
- Validation, success and failure tests exist.
- Tests pass in a clean virtual environment.

## References

- [Pytest](https://docs.pytest.org/)
- [FastAPI testing](https://fastapi.tiangolo.com/tutorial/testing/)
- [Video search](https://www.youtube.com/results?search_query=python+pytest+fastapi+testing+tutorial)
