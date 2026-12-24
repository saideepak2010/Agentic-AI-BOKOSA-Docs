-- Snowflake: Case-insensitive token/substring match + edit distance fuzzy check
SELECT product_id, name, price,
       EDITDISTANCE(LOWER(name), 'parcl box') AS edit_dist
FROM dim_products
WHERE name ILIKE '%parcel%'
   OR EDITDISTANCE(LOWER(name), 'parcl box') <= 3
ORDER BY edit_dist ASC
LIMIT 10;
