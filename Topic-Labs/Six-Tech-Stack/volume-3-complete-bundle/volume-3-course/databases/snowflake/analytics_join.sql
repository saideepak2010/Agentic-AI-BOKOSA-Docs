-- Snowflake SQL: Fact + Dimension analytical JOIN
SELECT o.order_id, p.name AS product_name, o.quantity, o.unit_price,
       (o.quantity * o.unit_price) AS line_total
FROM fact_orders o
INNER JOIN dim_products p ON p.product_id = o.product_id
QUALIFY ROW_NUMBER() OVER (PARTITION BY o.idempotency_key ORDER BY o.created_at DESC) = 1;
