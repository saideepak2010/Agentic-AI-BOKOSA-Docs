// Firebase Firestore has NO SQL JOIN. Denormalize productName onto the order document
// or fetch the referenced product document in application code.
import { getFirestore, doc, getDoc } from "firebase/firestore";

export async function getOrderWithProduct(orderId: string) {
  const db = getFirestore();
  const orderSnap = await getDoc(doc(db, "orders", orderId));
  if (!orderSnap.exists()) return null;
  const order = orderSnap.data();
  const productSnap = await getDoc(doc(db, "products", order.productId));
  return {
    orderId,
    productName: productSnap.exists() ? productSnap.data().name : "Unknown",
    quantity: order.quantity,
    unitPrice: order.unitPrice,
    lineTotal: order.quantity * order.unitPrice,
  };
}
