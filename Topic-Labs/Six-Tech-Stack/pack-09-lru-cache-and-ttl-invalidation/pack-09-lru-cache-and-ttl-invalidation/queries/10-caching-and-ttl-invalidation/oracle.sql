-- Oracle Database: Server Result Cache hint for rarely-changing lookup tables
SELECT /*+ RESULT_CACHE */ id, name, price
FROM products
WHERE id = 1;
