-- Oracle hierarchical query using CONNECT BY (or Recursive WITH)
SELECT id, name, LEVEL - 1 AS depth
FROM hubs
START WITH parent_id IS NULL
CONNECT BY PRIOR id = parent_id;
