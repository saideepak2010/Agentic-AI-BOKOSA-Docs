// Firestore: Enforce tenant ownership via Security Rules (server-enforced)
// and write soft-delete + audit entries inside a batched write.
import { getFirestore, writeBatch, doc, serverTimestamp } from "firebase/firestore";

export async function softDeleteOrder(tenantId: string, orderId: string, actorId: string) {
  const db = getFirestore();
  const batch = writeBatch(db);
  batch.update(doc(db, "orders", orderId), { deletedAt: serverTimestamp(), status: "DELETED" });
  batch.set(doc(db, "audit_log", `${orderId}_${Date.now()}`), {
    tenantId, orderId, actorId, action: "SOFT_DELETE", at: serverTimestamp()
  });
  await batch.commit();
}
