// Firestore: Sharded counter pattern (avoids 1 write/sec contention on a single doc)
// and Cloud Functions / Eventarc triggers for CDC-style downstream sync.
import { getFirestore, doc, runTransaction } from "firebase/firestore";

export async function incrementShardedCounter(productId: string, shardCount = 10) {
  const db = getFirestore();
  const shardId = String(Math.floor(Math.random() * shardCount));
  const ref = doc(db, "products", productId, "shards", shardId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    const current = snap.exists() ? (snap.data().count ?? 0) : 0;
    tx.set(ref, { count: current + 1 }, { merge: true });
  });
}
