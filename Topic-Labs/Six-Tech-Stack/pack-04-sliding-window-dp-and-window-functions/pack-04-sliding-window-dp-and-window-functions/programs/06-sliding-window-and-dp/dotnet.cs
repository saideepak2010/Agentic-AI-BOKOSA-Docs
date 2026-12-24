// C# 14 / .NET 10 — Fixed Sliding Window (Max K-Day Revenue) & 1D DP (Climbing Stairs)
// Sliding Window: O(n) time, O(1) space
public static class AnalyticsMath
{
    public static decimal MaxWindowSum(decimal[] dailyRevenue, int k)
    {
        if (k <= 0 || k > dailyRevenue.Length) throw new ArgumentOutOfRangeException(nameof(k));
        decimal windowSum = 0;
        for (int i = 0; i < k; i++) windowSum += dailyRevenue[i];
        decimal maxSum = windowSum;
        for (int i = k; i < dailyRevenue.Length; i++)
        {
            windowSum += dailyRevenue[i] - dailyRevenue[i - k];
            if (windowSum > maxSum) maxSum = windowSum;
        }
        return maxSum;
    }

    // 1D DP: Number of distinct ways to climb n steps (1 or 2 at a time)
    public static long ClimbStairs(int n)
    {
        if (n <= 2) return Math.Max(0, n);
        long prev2 = 1, prev1 = 2;
        for (int i = 3; i <= n; i++)
        {
            long curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}
