from dataclasses import dataclass
from decimal import Decimal

@dataclass(frozen=True)
class Product:
    id: int
    name: str
    unit_price: Decimal

    def line_total(self, quantity: int) -> Decimal:
        if quantity <= 0:
            raise ValueError("Quantity must be > 0")
        return self.unit_price * Decimal(quantity)

def two_sum(weights: list[int], target: int) -> tuple[int, int] | None:
    seen: dict[int, int] = {}
    for i, w in enumerate(weights):
        need = target - w
        if need in seen:
            return (seen[need], i)
        seen[w] = i
    return None
