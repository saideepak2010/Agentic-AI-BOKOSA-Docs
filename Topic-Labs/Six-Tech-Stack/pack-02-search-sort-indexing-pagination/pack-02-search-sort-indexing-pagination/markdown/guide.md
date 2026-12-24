# Pack 02: Binary Search, Merge Sort, Indexing & Keyset Pagination

## 1. Binary Search (O(log n))
1. Keep two pointers `lo = 0` and `hi = n - 1` on a **sorted** collection.
2. Compute `mid = lo + (hi - lo) // 2` (avoids integer overflow in fixed-width languages).
3. If `arr[mid] == target`, return `mid`; if smaller, discard left half (`lo = mid + 1`); else discard right half (`hi = mid - 1`).

![Binary Search](../assets/flowcharts/fc-03-binary-search.png)

## 2. Keyset (Cursor) Pagination vs. OFFSET
- **OFFSET** scans and throws away `N` rows—latency degrades linearly on deep pages.
- **Keyset pagination** seeks directly via a composite B-Tree index `(created_at DESC, id DESC)`.

![Keyset Pagination](../assets/flowcharts/fc-04-keyset-pagination.png)
