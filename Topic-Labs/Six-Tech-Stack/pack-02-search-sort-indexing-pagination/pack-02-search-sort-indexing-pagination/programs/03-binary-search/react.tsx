import { useState } from "react";
import { binarySearch } from "./nodejs";

export function BinarySearchDemo() {
  const sortedIds = [101, 204, 309, 412, 550, 680, 799];
  const [target, setTarget] = useState(412);
  const idx = binarySearch(sortedIds, target);
  return (
    <div>
      <p>Sorted IDs: {sortedIds.join(", ")}</p>
      <input type="number" value={target} onChange={(e) => setTarget(Number(e.target.value))} />
      <p>{idx >= 0 ? `Found at index ${idx}` : "Not found (-1)"}</p>
    </div>
  );
}
