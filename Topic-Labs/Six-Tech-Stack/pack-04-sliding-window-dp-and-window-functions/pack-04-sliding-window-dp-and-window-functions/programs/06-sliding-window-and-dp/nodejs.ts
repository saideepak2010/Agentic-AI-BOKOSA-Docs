// Node.js / TypeScript — Fixed Sliding Window & 1D DP
export function maxWindowSumCents(dailyCents: number[], k: number): number {
  if (k <= 0 || k > dailyCents.length) throw new RangeError("Invalid k");
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += dailyCents[i];
  let maxSum = windowSum;
  for (let i = k; i < dailyCents.length; i++) {
    windowSum += dailyCents[i] - dailyCents[i - k];
    if (windowSum > maxSum) maxSum = windowSum;
  }
  return maxSum;
}

export function climbStairs(n: number): number {
  if (n <= 2) return Math.max(0, n);
  let prev2 = 1, prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
