CREATE INDEX idx_orders_created_id ON orders (created_at DESC, id DESC);

SELECT id, product_id, quantity, unit_price, created_at
FROM orders
WHERE created_at < :cursor_ts OR (created_at = :cursor_ts AND id < :cursor_id)
ORDER BY created_at DESC, id DESC
FETCH FIRST 20 ROWS ONLY;
