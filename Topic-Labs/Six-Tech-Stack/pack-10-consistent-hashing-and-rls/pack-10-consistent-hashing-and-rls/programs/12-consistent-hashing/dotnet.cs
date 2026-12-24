// C# 14 / .NET 10 — Consistent Hash Ring with Virtual Nodes
using System.Security.Cryptography;
using System.Text;

public sealed class ConsistentHashRing(IEnumerable<string> nodes, int replicas = 100)
{
    private readonly SortedDictionary<uint, string> _ring = new();
    private readonly uint[] _keys;

    public ConsistentHashRing(IEnumerable<string> nodes, int replicas = 100) : this(nodes)
    {
        foreach (var node in nodes)
            for (int i = 0; i < replicas; i++)
                _ring[Hash($"{node}#{i}")] = node;
        _keys = [.. _ring.Keys];
    }

    public string GetNode(string key)
    {
        if (_keys.Length == 0) throw new InvalidOperationException("Ring is empty");
        uint h = Hash(key);
        int idx = Array.BinarySearch(_keys, h);
        if (idx < 0) idx = ~idx;
        if (idx >= _keys.Length) idx = 0;
        return _ring[_keys[idx]];
    }

    private static uint Hash(string input)
    {
        byte[] digest = SHA256.HashData(Encoding.UTF8.GetBytes(input));
        return BitConverter.ToUInt32(digest, 0);
    }
}
