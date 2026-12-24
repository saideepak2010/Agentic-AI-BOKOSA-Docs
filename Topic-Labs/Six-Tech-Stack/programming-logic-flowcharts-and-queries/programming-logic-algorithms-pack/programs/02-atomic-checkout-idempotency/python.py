# Python — Atomic Idempotent Checkout (use SQLAlchemy/DB TX in production)
import threading
from decimal import Decimal

class CheckoutService:
    def __init__(self):
        self._lock = threading.Lock()
        self._products = {1: {"price": Decimal("125.00"), "stock": 5}}
        self._orders: dict[str, dict] = {}

    def place_order(self, product_id: int, quantity: int, idempotency_key: str) -> tuple[int, dict]:
        if quantity <= 0 or not idempotency_key.strip():
            return 400, {"error": "Invalid quantity or idempotency key"}
        with self._lock:
            if idempotency_key in self._orders:
                return 200, {**self._orders[idempotency_key], "replayed": True}
            product = self._products.get(product_id)
            if not product:
                return 404, {"error": "Product not found"}
            if product["stock"] < quantity:
                return 409, {"error": "Insufficient stock"}
            product["stock"] -= quantity
            order = {"orderId": len(self._orders) + 1, "unitPrice": str(product["price"]), "quantity": quantity}
            self._orders[idempotency_key] = order
            return 201, {**order, "replayed": False}
