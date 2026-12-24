from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="ParcelVerse Volume 2 API")

PRODUCTS = {1: {"id": 1, "name": "Parcel Box", "price": 125.00, "stock": 5}}

class CreateOrderRequest(BaseModel):
    product_id: int = Field(gt=0)
    quantity: int = Field(gt=0)

@app.get("/api/products/{product_id}")
def get_product(product_id: int):
    product = PRODUCTS.get(product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

@app.post("/api/orders", status_code=201)
def create_order(req: CreateOrderRequest, idempotency_key: str | None = Header(default=None)):
    product = PRODUCTS.get(req.product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    if product["stock"] < req.quantity:
        raise HTTPException(status_code=409, detail="Insufficient inventory")
    return {
        "orderId": 101,
        "productId": product["id"],
        "quantity": req.quantity,
        "unitPrice": product["price"],
        "status": "RESERVED",
        "idempotencyKey": idempotency_key or "missing-key",
    }
