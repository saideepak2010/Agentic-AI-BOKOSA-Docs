// Firestore uses deterministic doc ID (idempotencyKey) inside runTransaction
import { getFirestore, doc, runTransaction } from "firebase/firestore";

export async function atomicCheckout(productId: string, qty: number, key: string) {
  const db = getFirestore();
  await runTransaction(db, async (tx) => {
    const orderRef = doc(db, "orders", key);
    if ((await tx.get(orderRef)).exists()) return;
    const prodRef = doc(db, "products", productId);
    const snap = await tx.get(prodRef);
    if (!snap.exists() || snap.data().stock < qty) throw new Error("409 Insufficient stock");
    tx.update(prodRef, { stock: snap.data().stock - qty });
    tx.set(orderRef, { productId, qty, unitPrice: snap.data().price, status: "CREATED" });
  });
}
