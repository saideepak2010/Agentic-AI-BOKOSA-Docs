// Node.js / TypeScript — Two-Sum Hash Map
// Time: O(n) | Space: O(n)
export function twoSum(weights: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>();
  for (let i = 0; i < weights.length; i++) {
    const need = target - weights[i];
    if (seen.has(need)) return [seen.get(need)!, i];
    seen.set(weights[i], i);
  }
  return null;
}
