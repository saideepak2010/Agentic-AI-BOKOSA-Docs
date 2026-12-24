# Pack 04: Sliding Window, 1D DP & Window Functions

## 1. Fixed Sliding Window (O(n) Time, O(1) Space)
Maintain a running sum of size `K` and slide it right by adding the entering element and subtracting the exiting element—avoiding $O(n \cdot K)$ recomputation.

![Sliding Window](../assets/flowcharts/fc-07-sliding-window.png)

## 2. Window Functions & Running Totals Across 7 Databases
- **PostgreSQL / SQL Server / MySQL 8+ / Oracle / Snowflake:** `SUM(...) OVER (PARTITION BY ... ORDER BY ... ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`.
- **MongoDB 5.0+:** `$setWindowFields` aggregation stage.
- **Firebase Firestore:** No window functions—compute prefix sums in application code (or maintain aggregated shards).

![Window Functions](../assets/flowcharts/fc-08-window-functions.png)
