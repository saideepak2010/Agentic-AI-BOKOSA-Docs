import { useState } from "react";

export function OrderCheckout() {
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitOrder(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const controller = new AbortController();
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": crypto.randomUUID(),
          "X-Correlation-Id": crypto.randomUUID(),
        },
        body: JSON.stringify({ productId: 1, quantity }),
      });
      if (res.status === 409) setMessage("Stock conflict (409): try fewer items.");
      else if (res.status === 403) setMessage("Forbidden (403): warehouse role required.");
      else if (!res.ok) setMessage(`Request failed (${res.status}).`);
      else setMessage("Order reserved (201).");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submitOrder}>
      <input type="number" min={1} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
      <button disabled={loading} type="submit">{loading ? "Submitting..." : "Checkout"}</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
