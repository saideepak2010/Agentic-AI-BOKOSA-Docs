BEGIN;
UPDATE products SET stock = stock - 2
WHERE id = 1 AND stock >= 2
RETURNING price, stock;
INSERT INTO orders (product_id, quantity, unit_price, idempotency_key)
VALUES (1, 2, 125.00, 'key-001');
COMMIT;
