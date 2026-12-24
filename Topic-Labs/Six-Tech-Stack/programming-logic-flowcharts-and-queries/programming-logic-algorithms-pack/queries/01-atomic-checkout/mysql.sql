START TRANSACTION;
UPDATE products SET stock = stock - 2 WHERE id = 1 AND stock >= 2;
-- Verify ROW_COUNT() = 1 in application code before INSERT
INSERT INTO orders (product_id, quantity, unit_price, idempotency_key)
VALUES (1, 2, 125.00, 'key-001');
COMMIT;
