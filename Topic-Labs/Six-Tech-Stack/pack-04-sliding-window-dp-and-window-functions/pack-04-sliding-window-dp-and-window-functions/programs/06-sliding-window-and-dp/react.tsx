import { useState } from "react";
import { maxWindowSumCents } from "./nodejs";

export function RevenueWindowWidget() {
  const dailyCents = [12000, 15000, 9000, 21000, 18000, 14000];
  const [k, setK] = useState(3);
  const best = maxWindowSumCents(dailyCents, Math.min(Math.max(1, k), dailyCents.length));
  return (
    <div>
      <label>Window (days): <input type="number" min={1} max={dailyCents.length} value={k} onChange={e => setK(Number(e.target.value))} /></label>
      <p>Best {k}-day revenue: ${(best / 100).toFixed(2)}</p>
    </div>
  );
}
