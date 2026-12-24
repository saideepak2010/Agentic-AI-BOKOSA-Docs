-- MySQL 8.0+
WITH RECURSIVE hub_tree AS (
    SELECT id, name, parent_id, 0 AS depth
    FROM hubs
    WHERE parent_id IS NULL
    UNION ALL
    SELECT h.id, h.name, h.parent_id, t.depth + 1
    FROM hubs h
    INNER JOIN hub_tree t ON h.parent_id = t.id
    WHERE t.depth < 10
)
SELECT id, name, depth FROM hub_tree ORDER BY depth, id;
