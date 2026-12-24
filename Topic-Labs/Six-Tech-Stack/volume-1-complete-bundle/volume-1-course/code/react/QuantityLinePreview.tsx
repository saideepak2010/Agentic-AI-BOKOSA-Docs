import { useState } from "react";

export function QuantityLinePreview({ unitPrice }: { unitPrice: number }) {
  const [qty, setQty] = useState(1);
  return (
    <div>
      <input
        type="number"
        min={1}
        value={qty}
        onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
      />
      <span>Preview total: ${(unitPrice * qty).toFixed(2)}</span>
    </div>
  );
}
