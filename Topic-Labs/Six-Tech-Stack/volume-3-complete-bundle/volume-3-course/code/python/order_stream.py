import asyncio, json
from fastapi import FastAPI
from fastapi.responses import StreamingResponse

app = FastAPI()

@app.get("/api/orders/{order_id}/events")
async def order_events(order_id: int):
    async def gen():
        for state in ["RESERVED", "PACKED", "DISPATCHED"]:
            yield f"data: {json.dumps({'orderId': order_id, 'status': state})}\n\n"
            await asyncio.sleep(0.5)
    return StreamingResponse(gen(), media_type="text/event-stream")
