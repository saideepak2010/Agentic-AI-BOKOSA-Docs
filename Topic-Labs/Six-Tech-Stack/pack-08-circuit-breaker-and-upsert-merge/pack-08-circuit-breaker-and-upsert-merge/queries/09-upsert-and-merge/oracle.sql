MERGE INTO products t
USING (SELECT 1 AS id, 'Parcel Box' AS name, 129.00 AS price, 10 AS stock FROM dual) s
ON (t.id = s.id)
WHEN MATCHED THEN
    UPDATE SET t.name = s.name, t.price = s.price, t.stock = s.stock
WHEN NOT MATCHED THEN
    INSERT (id, name, price, stock) VALUES (s.id, s.name, s.price, s.stock);
