// Firestore cursor pagination using startAfter() on the last document snapshot
import { getFirestore, collection, query, orderBy, startAfter, limit, getDocs, DocumentSnapshot } from "firebase/firestore";

export async function getOrdersPage(lastDoc?: DocumentSnapshot) {
  const db = getFirestore();
  const base = [orderBy("createdAt", "desc"), limit(20)];
  const q = lastDoc
    ? query(collection(db, "orders"), orderBy("createdAt", "desc"), startAfter(lastDoc), limit(20))
    : query(collection(db, "orders"), ...base);
  const snap = await getDocs(q);
  return { docs: snap.docs.map(d => ({ id: d.id, ...d.data() })), nextCursor: snap.docs.at(-1) };
}
