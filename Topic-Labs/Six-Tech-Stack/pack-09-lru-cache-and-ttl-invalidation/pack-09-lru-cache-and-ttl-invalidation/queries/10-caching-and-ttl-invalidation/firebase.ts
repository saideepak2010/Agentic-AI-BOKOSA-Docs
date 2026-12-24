// Firestore: Supports TTL policies on a Timestamp field (e.g. `expireAt`) + local offline cache
import { getFirestore, doc, setDoc, Timestamp } from "firebase/firestore";

export async function cacheProductResponse(productId: string, payload: object) {
  const db = getFirestore();
  await setDoc(doc(db, "api_cache", productId), {
    payload,
    expireAt: Timestamp.fromMillis(Date.now() + 300_000),
  });
}
