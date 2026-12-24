// Firestore has NO GROUP BY / Top-N per group. Query each productId separately with limit(3).
import { getFirestore, collection, query, where, orderBy, limit, getDocs } from "firebase/firestore";

export async function getTop3OrdersForProducts(productIds: string[]) {
  const db = getFirestore();
  const results: Record<string, unknown[]> = {};
  await Promise.all(productIds.map(async (pid) => {
    const q = query(
      collection(db, "orders"),
      where("productId", "==", pid),
      orderBy("revenue", "desc"),
      limit(3)
    );
    const snap = await getDocs(q);
    results[pid] = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }));
  return results;
}
