// C# 14 / .NET 10 — O(1) LRU Cache (Dictionary + LinkedList)
public sealed class LruCache<TKey, TValue>(int capacity) where TKey : notnull
{
    private readonly Dictionary<TKey, LinkedListNode<(TKey Key, TValue Value)>> _map = new();
    private readonly LinkedList<(TKey Key, TValue Value)> _list = new();

    public bool TryGet(TKey key, out TValue value)
    {
        if (!_map.TryGetValue(key, out var node)) { value = default!; return false; }
        _list.Remove(node);
        _list.AddFirst(node);
        value = node.Value.Value;
        return true;
    }

    public void Put(TKey key, TValue value)
    {
        if (_map.TryGetValue(key, out var existing))
        {
            _list.Remove(existing);
            existing.Value = (key, value);
            _list.AddFirst(existing);
            return;
        }
        if (_map.Count >= capacity && _list.Last is { } lru)
        {
            _map.Remove(lru.Value.Key);
            _list.RemoveLast();
        }
        _map[key] = _list.AddFirst((key, value));
    }
}
