import { getFirestore, doc, setDoc } from "firebase/firestore";

export async function upsertProduct(id: string, name: string, price: number, stock: number) {
  const db = getFirestore();
  await setDoc(doc(db, "products", id), { name, price, stock }, { merge: true });
}
