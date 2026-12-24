WITH RECURSIVE hub_tree (id, name, parent_id, depth) AS (
    SELECT id, name, parent_id, 0
    FROM hubs
    WHERE parent_id IS NULL
    UNION ALL
    SELECT h.id, h.name, h.parent_id, t.depth + 1
    FROM hubs h
    INNER JOIN hub_tree t ON h.parent_id = t.id
    WHERE t.depth < 10
)
SELECT id, name, depth FROM hub_tree ORDER BY depth, id;
