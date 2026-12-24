// Node.js / TypeScript — Binary Search (Sorted array)
// Time: O(log n) | Space: O(1)
export function binarySearch(sortedIds: number[], target: number): number {
  let lo = 0;
  let hi = sortedIds.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (sortedIds[mid] === target) return mid;
    if (sortedIds[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
