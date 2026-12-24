// ASP.NET Core 10 / C# 14 — Atomic Checkout Logic (No oversell, idempotent)
public sealed record CheckoutRequest(long ProductId, int Quantity, string IdempotencyKey);

public sealed class CheckoutService
{
    private readonly object _lock = new();
    private readonly Dictionary<long, (decimal Price, int Stock)> _products = new() { [1] = (125.00m, 5) };
    private readonly Dictionary<string, (long OrderId, decimal UnitPrice, int Qty)> _orders = new();

    public (int StatusCode, object Body) PlaceOrder(CheckoutRequest req)
    {
        if (req.Quantity <= 0 || string.IsNullOrWhiteSpace(req.IdempotencyKey))
            return (400, new { error = "Invalid quantity or idempotency key" });

        lock (_lock) // In production, the DB transaction + UNIQUE index enforces this!
        {
            if (_orders.TryGetValue(req.IdempotencyKey, out var existing))
                return (200, new { existing.OrderId, existing.UnitPrice, existing.Qty, replayed = true });

            if (!_products.TryGetValue(req.ProductId, out var p))
                return (404, new { error = "Product not found" });

            if (p.Stock < req.Quantity)
                return (409, new { error = "Insufficient stock" });

            _products[req.ProductId] = (p.Price, p.Stock - req.Quantity);
            long newId = _orders.Count + 1;
            _orders[req.IdempotencyKey] = (newId, p.Price, req.Quantity);
            return (201, new { orderId = newId, unitPrice = p.Price, quantity = req.Quantity, replayed = false });
        }
    }
}
