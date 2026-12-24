-- MySQL 8.0+
SELECT id, product_id, quantity, unit_price,
       SUM(quantity * unit_price) OVER (
           PARTITION BY product_id
           ORDER BY created_at, id
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS running_revenue
FROM orders
ORDER BY product_id, created_at, id;
