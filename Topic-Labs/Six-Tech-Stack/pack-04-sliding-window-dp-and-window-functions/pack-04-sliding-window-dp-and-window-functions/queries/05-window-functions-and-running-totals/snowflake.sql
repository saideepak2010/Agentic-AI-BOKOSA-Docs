SELECT order_id, product_id, quantity, unit_price,
       SUM(quantity * unit_price) OVER (
           PARTITION BY product_id
           ORDER BY created_at, order_id
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS running_revenue
FROM fact_orders
ORDER BY product_id, created_at, order_id;
