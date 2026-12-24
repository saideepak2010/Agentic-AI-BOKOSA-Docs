-- PostgreSQL: Full-text search + trigram fuzzy fallback (requires pg_trgm extension)
CREATE INDEX IF NOT EXISTS idx_products_name_trgm ON products USING GIN (name gin_trgm_ops);

SELECT id, name, price,
       similarity(name, 'parcl box') AS sim_score
FROM products
WHERE to_tsvector('english', name) @@ plainto_tsquery('english', 'parcel box')
   OR name % 'parcl box'
ORDER BY sim_score DESC
LIMIT 10;
