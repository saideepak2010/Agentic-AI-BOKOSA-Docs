DECLARE
    v_price products.price%TYPE;
BEGIN
    UPDATE products SET stock = stock - 2
    WHERE id = 1 AND stock >= 2
    RETURNING price INTO v_price;
    IF SQL%ROWCOUNT <> 1 THEN
        RAISE_APPLICATION_ERROR(-20001, 'Insufficient stock');
    END IF;
    INSERT INTO orders (product_id, quantity, unit_price, idempotency_key)
    VALUES (1, 2, v_price, 'key-001');
    COMMIT;
END;
/
