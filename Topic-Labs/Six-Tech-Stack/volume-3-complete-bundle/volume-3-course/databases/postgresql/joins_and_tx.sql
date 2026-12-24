-- PostgreSQL: Order + Product JOIN with snapshot price
SELECT o.id AS order_id, p.name AS product_name, o.quantity, o.unit_price,
       (o.quantity * o.unit_price) AS line_total
FROM orders o
INNER JOIN products p ON p.id = o.product_id
WHERE o.id = 1;
