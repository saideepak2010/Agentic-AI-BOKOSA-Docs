// Java 25 — Trie Prefix Autocomplete
import java.util.*;

public final class TrieAutocomplete {
    private static final class Node {
        final Map<Character, Node> children = new TreeMap<>();
        boolean isEnd;
    }

    private final Node root = new Node();

    public void insert(String word) {
        Node cur = root;
        for (char ch : word.toLowerCase(Locale.ROOT).toCharArray()) {
            cur = cur.children.computeIfAbsent(ch, k -> new Node());
        }
        cur.isEnd = true;
    }

    public List<String> suggest(String prefix, int limit) {
        Node cur = root;
        String p = prefix.toLowerCase(Locale.ROOT);
        for (char ch : p.toCharArray()) {
            cur = cur.children.get(ch);
            if (cur == null) return List.of();
        }
        List<String> out = new ArrayList<>();
        dfs(cur, new StringBuilder(p), out, limit);
        return out;
    }

    private void dfs(Node node, StringBuilder sb, List<String> out, int limit) {
        if (out.size() >= limit) return;
        if (node.isEnd) out.add(sb.toString());
        for (var entry : node.children.entrySet()) {
            if (out.size() >= limit) return;
            sb.append(entry.getKey());
            dfs(entry.getValue(), sb, out, limit);
            sb.setLength(sb.length() - 1);
        }
    }
}
