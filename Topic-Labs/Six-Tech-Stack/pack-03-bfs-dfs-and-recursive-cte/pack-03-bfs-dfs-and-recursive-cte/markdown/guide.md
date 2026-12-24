# Pack 03: BFS/DFS Graph Traversal & Recursive Tree Queries

## 1. BFS (Queue) vs. DFS (Stack)
- **BFS** uses a FIFO Queue to visit nodes level-by-level—ideal for finding the **shortest unweighted path** between delivery hubs.
- **DFS** uses a LIFO Stack (or recursion) to explore as deep as possible before backtracking—ideal for cycle detection and topological sorting.

![BFS vs DFS](../assets/flowcharts/fc-05-bfs-dfs.png)

## 2. Recursive Tree / Hierarchy Queries Across 7 Databases
- **PostgreSQL / MySQL 8+ / Snowflake:** `WITH RECURSIVE` CTE with depth guard.
- **SQL Server:** `WITH` CTE + `OPTION (MAXRECURSION N)`.
- **Oracle:** `START WITH ... CONNECT BY PRIOR` (or recursive CTE).
- **MongoDB:** `$graphLookup` aggregation stage.
- **Firebase Firestore:** No recursive joins—store `ancestorIds` array and query with `array-contains`.

![Recursive CTE](../assets/flowcharts/fc-06-recursive-cte.png)
