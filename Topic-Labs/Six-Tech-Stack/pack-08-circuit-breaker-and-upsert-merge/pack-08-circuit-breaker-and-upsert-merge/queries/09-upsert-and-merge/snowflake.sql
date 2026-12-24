MERGE INTO dim_products t
USING (SELECT 1 AS product_id, 'Parcel Box' AS name, 129.00 AS price) s
ON t.product_id = s.product_id
WHEN MATCHED THEN
    UPDATE SET t.name = s.name, t.price = s.price
WHEN NOT MATCHED THEN
    INSERT (product_id, name, price) VALUES (s.product_id, s.name, s.price);
