# Python 3.12+ — Trie Prefix Autocomplete
class TrieNode:
    def __init__(self) -> None:
        self.children: dict[str, TrieNode] = {}
        self.is_end: bool = False

class TrieAutocomplete:
    def __init__(self) -> None:
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        cur = self.root
        for ch in word.lower():
            cur = cur.children.setdefault(ch, TrieNode())
        cur.is_end = True

    def suggest(self, prefix: str, limit: int = 5) -> list[str]:
        cur = self.root
        p = prefix.lower()
        for ch in p:
            if ch not in cur.children:
                return []
            cur = cur.children[ch]
        results: list[str] = []
        self._dfs(cur, list(p), results, limit)
        return results

    def _dfs(self, node: TrieNode, buf: list[str], out: list[str], limit: int) -> None:
        if len(out) >= limit:
            return
        if node.is_end:
            out.append("".join(buf))
        for ch in sorted(node.children):
            if len(out) >= limit:
                return
            buf.append(ch)
            self._dfs(node.children[ch], buf, out, limit)
            buf.pop()
