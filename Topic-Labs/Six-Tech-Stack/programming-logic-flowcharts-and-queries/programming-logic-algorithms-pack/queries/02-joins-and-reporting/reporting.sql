-- Relational JOIN (PostgreSQL / MySQL / SQL Server / Oracle / Snowflake)
SELECT o.id AS order_id, p.name AS product_name, o.quantity, o.unit_price,
       (o.quantity * o.unit_price) AS line_total
FROM orders o
INNER JOIN products p ON p.id = o.product_id
ORDER BY o.created_at DESC;
