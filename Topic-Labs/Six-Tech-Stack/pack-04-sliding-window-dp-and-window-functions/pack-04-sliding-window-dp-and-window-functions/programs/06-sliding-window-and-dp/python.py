# Python 3.12+ — Fixed Sliding Window & 1D DP
from decimal import Decimal

def max_window_sum(daily_revenue: list[Decimal], k: int) -> Decimal:
    if k <= 0 or k > len(daily_revenue):
        raise ValueError("Invalid window size k")
    window_sum = sum(daily_revenue[:k], Decimal("0"))
    max_sum = window_sum
    for i in range(k, len(daily_revenue)):
        window_sum += daily_revenue[i] - daily_revenue[i - k]
        if window_sum > max_sum:
            max_sum = window_sum
    return max_sum

def climb_stairs(n: int) -> int:
    if n <= 2:
        return max(0, n)
    prev2, prev1 = 1, 2
    for _ in range(3, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1
