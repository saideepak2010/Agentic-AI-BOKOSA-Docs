// C# 14 / .NET 10 — Trie Prefix Autocomplete
public sealed class TrieAutocomplete
{
    private sealed class Node
    {
        public Dictionary<char, Node> Children { get; } = new();
        public bool IsEnd { get; set; }
    }

    private readonly Node _root = new();

    public void Insert(string word)
    {
        var cur = _root;
        foreach (char ch in word.ToLowerInvariant())
        {
            if (!cur.Children.TryGetValue(ch, out var next))
                cur.Children[ch] = next = new Node();
            cur = next;
        }
        cur.IsEnd = true;
    }

    public List<string> Suggest(string prefix, int limit = 5)
    {
        var cur = _root;
        var p = prefix.ToLowerInvariant();
        foreach (char ch in p)
            if (!cur.Children.TryGetValue(ch, out cur)) return [];

        var results = new List<string>();
        Dfs(cur, new System.Text.StringBuilder(p), results, limit);
        return results;
    }

    private static void Dfs(Node node, System.Text.StringBuilder sb, List<string> outList, int limit)
    {
        if (outList.Count >= limit) return;
        if (node.IsEnd) outList.Add(sb.ToString());
        foreach (var (ch, child) in node.Children)
        {
            if (outList.Count >= limit) return;
            sb.Append(ch);
            Dfs(child, sb, outList, limit);
            sb.Length--;
        }
    }
}
