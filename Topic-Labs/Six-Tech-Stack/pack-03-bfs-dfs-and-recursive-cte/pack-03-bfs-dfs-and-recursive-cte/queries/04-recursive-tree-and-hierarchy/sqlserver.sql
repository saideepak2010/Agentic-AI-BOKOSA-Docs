WITH HubTree AS (
    SELECT Id, Name, ParentId, 0 AS Depth
    FROM dbo.Hubs
    WHERE ParentId IS NULL
    UNION ALL
    SELECT h.Id, h.Name, h.ParentId, t.Depth + 1
    FROM dbo.Hubs h
    INNER JOIN HubTree t ON h.ParentId = t.Id
)
SELECT Id, Name, Depth
FROM HubTree
OPTION (MAXRECURSION 10);
