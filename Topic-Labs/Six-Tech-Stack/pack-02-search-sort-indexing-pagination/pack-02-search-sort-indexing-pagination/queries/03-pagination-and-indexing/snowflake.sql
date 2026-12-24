-- Snowflake uses micro-partitions & clustering keys (not B-Tree indexes)
ALTER TABLE fact_orders CLUSTER BY (TO_DATE(created_at));

SELECT order_id, product_id, quantity, unit_price, created_at
FROM fact_orders
WHERE created_at < :cursor_ts
ORDER BY created_at DESC, order_id DESC
LIMIT 20;
