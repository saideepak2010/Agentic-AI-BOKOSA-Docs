// Firestore has NO native full-text or fuzzy search engine.
// Use range prefix queries for simple autocomplete, or sync to Typesense/Algolia/Meilisearch.
import { getFirestore, collection, query, orderBy, startAt, endAt, limit, getDocs } from "firebase/firestore";

export async function prefixSearchProducts(prefix: string) {
  const db = getFirestore();
  const q = query(
    collection(db, "products"),
    orderBy("name"),
    startAt(prefix.toLowerCase()),
    endAt(prefix.toLowerCase() + "\uf8ff"),
    limit(10)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
