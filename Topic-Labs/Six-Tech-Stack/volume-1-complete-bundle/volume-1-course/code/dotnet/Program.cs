public sealed class Product
{
    public required long Id { get; init; }
    public required string Name { get; init; }
    public decimal UnitPrice { get; init; }
    public decimal LineTotal(int quantity) =>
        quantity > 0 ? UnitPrice * quantity : throw new ArgumentOutOfRangeException(nameof(quantity));
}

static (int, int)? TwoSum(int[] weights, int target)
{
    var seen = new Dictionary<int, int>();
    for (int i = 0; i < weights.Length; i++)
    {
        int need = target - weights[i];
        if (seen.TryGetValue(need, out int j)) return (j, i);
        seen[weights[i]] = i;
    }
    return null;
}
