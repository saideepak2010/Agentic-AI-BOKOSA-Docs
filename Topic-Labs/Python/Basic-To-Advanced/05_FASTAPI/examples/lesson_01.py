from fastapi import FastAPI, HTTPException
app=FastAPI()
@app.get("/items/{item_id}")
def read(item_id:int):
    if item_id<1:raise HTTPException(404,"not found")
    return {"id":item_id}
