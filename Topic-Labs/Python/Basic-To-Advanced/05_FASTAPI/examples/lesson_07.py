from fastapi import FastAPI, APIRouter
r=APIRouter(prefix="/v1")
@r.get("/ping")
def ping(): return {"pong":True}
app=FastAPI();app.include_router(r)
