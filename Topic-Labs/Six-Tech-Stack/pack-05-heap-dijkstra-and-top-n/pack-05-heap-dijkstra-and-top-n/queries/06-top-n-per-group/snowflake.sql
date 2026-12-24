-- Snowflake supports QUALIFY to filter window functions directly
SELECT order_id, product_id, (quantity * unit_price) AS revenue
FROM fact_orders
QUALIFY ROW_NUMBER() OVER (PARTITION BY product_id ORDER BY (quantity * unit_price) DESC, order_id DESC) <= 3;
