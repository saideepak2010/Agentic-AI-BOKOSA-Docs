// C# 14 / .NET 10 — Two-Sum Hash Map
// Time: O(n) | Space: O(n)
public static class ParcelMatcher
{
    public static (int First, int Second)? TwoSum(int[] weights, int target)
    {
        var seen = new Dictionary<int, int>(); // value -> index
        for (int i = 0; i < weights.Length; i++)
        {
            int need = target - weights[i];
            if (seen.TryGetValue(need, out int j))
                return (j, i);
            seen[weights[i]] = i;
        }
        return null;
    }
}
