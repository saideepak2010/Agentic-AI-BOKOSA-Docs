// Java 25 — Binary Search (Sorted array)
// Time: O(log n) | Space: O(1)
public final class OrderLookup {
    public static int binarySearch(int[] sortedIds, int target) {
        int lo = 0, hi = sortedIds.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (sortedIds[mid] == target) return mid;
            if (sortedIds[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
}
