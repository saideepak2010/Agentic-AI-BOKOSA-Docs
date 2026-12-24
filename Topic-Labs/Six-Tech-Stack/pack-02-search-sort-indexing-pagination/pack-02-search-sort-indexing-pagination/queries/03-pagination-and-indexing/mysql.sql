CREATE INDEX idx_orders_created_id ON orders (created_at DESC, id DESC);

SELECT id, product_id, quantity, unit_price, created_at
FROM orders
WHERE (created_at, id) < ('2026-12-24 12:00:00', 1050)
ORDER BY created_at DESC, id DESC
LIMIT 20;
