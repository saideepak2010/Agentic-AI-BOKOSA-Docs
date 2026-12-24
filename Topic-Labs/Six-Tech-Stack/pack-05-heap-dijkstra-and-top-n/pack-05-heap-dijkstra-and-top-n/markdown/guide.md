# Pack 05: Dijkstra Shortest Path (Min-Heap) & Top-N Per Group

## 1. Dijkstra Shortest Path — O((V + E) log V)
Use a **Min-Heap / Priority Queue** to always expand the closest unvisited delivery hub. Requires non-negative edge weights.

![Dijkstra Flowchart](../assets/flowcharts/fc-09-dijkstra.png)

## 2. Top-N Per Group Across All 7 Databases
- **PostgreSQL / SQL Server / MySQL 8+ / Oracle:** `ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)` inside a CTE filtered by `rn <= 3`.
- **Snowflake:** Direct `QUALIFY ROW_NUMBER() OVER (...) <= 3`.
- **MongoDB 5.2+:** `$group` with `$topN` accumulator.
- **Firebase Firestore:** Fan out `where("productId", "==", pid)` + `orderBy("revenue", "desc")` + `limit(3)` per group.

![Top-N Per Group](../assets/flowcharts/fc-10-top-n-per-group.png)
