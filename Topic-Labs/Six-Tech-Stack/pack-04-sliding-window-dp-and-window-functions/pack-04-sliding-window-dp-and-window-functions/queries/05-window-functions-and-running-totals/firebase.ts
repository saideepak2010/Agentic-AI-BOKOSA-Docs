// Firestore has NO window functions. Fetch ordered docs and compute running total in app code.
import { getFirestore, collection, query, where, orderBy, getDocs } from "firebase/firestore";

export async function getRunningRevenue(productId: string) {
  const db = getFirestore();
  const q = query(
    collection(db, "orders"),
    where("productId", "==", productId),
    orderBy("createdAt", "asc")
  );
  const snap = await getDocs(q);
  let running = 0;
  return snap.docs.map(d => {
    const data = d.data();
    running += data.quantity * data.unitPrice;
    return { id: d.id, runningRevenue: running };
  });
}
