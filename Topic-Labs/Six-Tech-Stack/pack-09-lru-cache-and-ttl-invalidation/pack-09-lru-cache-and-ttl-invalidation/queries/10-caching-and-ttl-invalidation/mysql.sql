-- MySQL 8.0: Query cache was removed in 8.0 — use Redis / Memcached cache-aside
SELECT id, name, price FROM products WHERE id = 1;
