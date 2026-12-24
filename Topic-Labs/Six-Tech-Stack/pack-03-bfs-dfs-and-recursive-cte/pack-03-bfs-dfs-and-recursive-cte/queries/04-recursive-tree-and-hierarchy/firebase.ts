// Firestore has NO recursive CTE. Store an `ancestorIds` array (materialized path) on each doc.
import { getFirestore, collection, query, where, getDocs } from "firebase/firestore";

export async function getSubHubs(rootHubId: string) {
  const db = getFirestore();
  const q = query(collection(db, "hubs"), where("ancestorIds", "array-contains", rootHubId));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
