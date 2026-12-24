import { useEffect, useState } from "react";

export function OrderStatusStream({ orderId }: { orderId: number }) {
  const [status, setStatus] = useState("CONNECTING");
  useEffect(() => {
    const es = new EventSource(`/api/orders/${orderId}/events`);
    es.onmessage = (e) => setStatus(JSON.parse(e.data).status);
    return () => es.close();
  }, [orderId]);
  return <p>Order #{orderId} status: <strong>{status}</strong></p>;
}
