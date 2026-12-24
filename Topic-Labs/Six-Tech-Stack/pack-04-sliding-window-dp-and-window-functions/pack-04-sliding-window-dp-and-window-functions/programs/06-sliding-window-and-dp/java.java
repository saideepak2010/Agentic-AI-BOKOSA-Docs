// Java 25 — Fixed Sliding Window & 1D DP
import java.math.BigDecimal;

public final class AnalyticsMath {
    public static BigDecimal maxWindowSum(BigDecimal[] dailyRevenue, int k) {
        if (k <= 0 || k > dailyRevenue.length) throw new IllegalArgumentException("Invalid k");
        BigDecimal windowSum = BigDecimal.ZERO;
        for (int i = 0; i < k; i++) windowSum = windowSum.add(dailyRevenue[i]);
        BigDecimal maxSum = windowSum;
        for (int i = k; i < dailyRevenue.length; i++) {
            windowSum = windowSum.add(dailyRevenue[i]).subtract(dailyRevenue[i - k]);
            if (windowSum.compareTo(maxSum) > 0) maxSum = windowSum;
        }
        return maxSum;
    }

    public static long climbStairs(int n) {
        if (n <= 2) return Math.max(0, n);
        long prev2 = 1, prev1 = 2;
        for (int i = 3; i <= n; i++) {
            long curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}
