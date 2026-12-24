INSERT INTO products (id, name, price, stock)
VALUES (1, 'Parcel Box', 129.00, 10)
ON CONFLICT (id) DO UPDATE
SET name = EXCLUDED.name,
    price = EXCLUDED.price,
    stock = EXCLUDED.stock;
