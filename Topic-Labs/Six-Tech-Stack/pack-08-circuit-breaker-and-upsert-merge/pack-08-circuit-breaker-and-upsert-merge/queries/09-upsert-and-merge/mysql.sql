INSERT INTO products (id, name, price, stock)
VALUES (1, 'Parcel Box', 129.00, 10) AS new_row
ON DUPLICATE KEY UPDATE
    name = new_row.name,
    price = new_row.price,
    stock = new_row.stock;
