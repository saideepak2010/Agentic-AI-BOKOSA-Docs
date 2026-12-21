from fastapi import FastAPI
from fastapi.testclient import TestClient
app=FastAPI()
@app.get("/")
def root():return {"ok":True}
assert TestClient(app).get("/").json()=={"ok":True}
