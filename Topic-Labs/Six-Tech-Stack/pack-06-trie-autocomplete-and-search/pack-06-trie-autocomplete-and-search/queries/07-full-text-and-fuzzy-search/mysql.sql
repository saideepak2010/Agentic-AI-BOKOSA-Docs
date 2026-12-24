-- MySQL (InnoDB): FULLTEXT boolean/natural-language search
ALTER TABLE products ADD FULLTEXT INDEX ft_products_name (name);

SELECT id, name, price,
       MATCH(name) AGAINST('parcel box' IN NATURAL LANGUAGE MODE) AS relevance
FROM products
WHERE MATCH(name) AGAINST('parcel box' IN NATURAL LANGUAGE MODE)
ORDER BY relevance DESC
LIMIT 10;
