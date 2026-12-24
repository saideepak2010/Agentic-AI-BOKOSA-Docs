-- Oracle Database: Oracle Text CONTAINS / fuzzy operator
SELECT id, name, price, SCORE(1) AS relevance
FROM products
WHERE CONTAINS(name, 'fuzzy(parcel, 70, 6, weight)', 1) > 0
ORDER BY SCORE(1) DESC
FETCH FIRST 10 ROWS ONLY;
