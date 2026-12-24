# Pack 06: Trie Prefix Autocomplete & Full-Text / Fuzzy Search

## 1. Trie Prefix Autocomplete — O(m + k)
Walk the prefix `m` characters down a character tree, then collect up to `k` matching SKUs in the subtree.

![Trie Autocomplete](../assets/flowcharts/fc-11-trie-autocomplete.png)

## 2. Full-Text & Fuzzy Search Across All 7 Databases
- **PostgreSQL:** `tsvector` + `pg_trgm` GIN trigram similarity.
- **SQL Server:** Full-Text `CONTAINSTABLE`.
- **MySQL:** InnoDB `FULLTEXT` index + `MATCH ... AGAINST`.
- **Oracle:** Oracle Text `CONTAINS` with `fuzzy()`.
- **Snowflake:** `ILIKE` + `EDITDISTANCE()`.
- **MongoDB:** `$text` index (or Atlas Search for typo tolerance).
- **Firebase Firestore:** Prefix range queries (`\uf8ff`) or external search index sync.

![Full-Text Search](../assets/flowcharts/fc-12-full-text-search.png)
