// Node.js / TypeScript — Trie Prefix Autocomplete
class TrieNode {
  children = new Map<string, TrieNode>();
  isEnd = false;
}

export class TrieAutocomplete {
  private root = new TrieNode();

  insert(word: string): void {
    let cur = this.root;
    for (const ch of word.toLowerCase()) {
      if (!cur.children.has(ch)) cur.children.set(ch, new TrieNode());
      cur = cur.children.get(ch)!;
    }
    cur.isEnd = true;
  }

  suggest(prefix: string, limit = 5): string[] {
    let cur: TrieNode | undefined = this.root;
    const p = prefix.toLowerCase();
    for (const ch of p) {
      cur = cur.children.get(ch);
      if (!cur) return [];
    }
    const out: string[] = [];
    this.dfs(cur, p, out, limit);
    return out;
  }

  private dfs(node: TrieNode, acc: string, out: string[], limit: number): void {
    if (out.length >= limit) return;
    if (node.isEnd) out.push(acc);
    for (const [ch, child] of [...node.children.entries()].sort()) {
      if (out.length >= limit) return;
      this.dfs(child, acc + ch, out, limit);
    }
  }
}
