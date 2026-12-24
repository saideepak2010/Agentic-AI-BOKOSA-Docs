import { useMemo, useState } from "react";
import { TrieAutocomplete } from "./nodejs";

export function SkuAutocompleteBox() {
  const [q, setQ] = useState("par");
  const trie = useMemo(() => {
    const t = new TrieAutocomplete();
    ["parcel box", "parcel tape", "padded mailer", "pallet wrap"].forEach(s => t.insert(s));
    return t;
  }, []);
  const suggestions = trie.suggest(q, 5);
  return (
    <div>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search SKU..." />
      <ul>{suggestions.map(s => <li key={s}>{s}</li>)}</ul>
    </div>
  );
}
