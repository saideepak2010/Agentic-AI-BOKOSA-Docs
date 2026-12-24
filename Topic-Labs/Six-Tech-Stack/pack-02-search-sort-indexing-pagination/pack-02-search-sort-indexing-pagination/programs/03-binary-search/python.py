# Python 3.12+ — Binary Search (Sorted list)
# Time: O(log n) | Space: O(1)
def binary_search(sorted_ids: list[int], target: int) -> int:
    lo, hi = 0, len(sorted_ids) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if sorted_ids[mid] == target:
            return mid
        if sorted_ids[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
