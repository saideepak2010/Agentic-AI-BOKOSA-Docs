// React (TypeScript) — Interactive Two-Sum Drone Weight Matcher
import { useState } from "react";
import { twoSum } from "./nodejs";

export function TwoSumWidget() {
  const [target, setTarget] = useState(10);
  const weights = [2, 7, 11, 15, 3];
  const pair = twoSum(weights, target);
  return (
    <div>
      <p>Parcel Weights: {weights.join(", ")}</p>
      <input type="number" value={target} onChange={(e) => setTarget(Number(e.target.value))} />
      <p>{pair ? `Match indices: [${pair[0]}, ${pair[1]}]` : "No matching pair"}</p>
    </div>
  );
}
