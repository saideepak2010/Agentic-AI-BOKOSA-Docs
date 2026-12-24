-- MySQL 8.0+
WITH ranked AS (
    SELECT id, product_id, (quantity * unit_price) AS revenue,
           ROW_NUMBER() OVER (PARTITION BY product_id ORDER BY (quantity * unit_price) DESC, id DESC) AS rn
    FROM orders
)
SELECT id, product_id, revenue FROM ranked WHERE rn <= 3;
