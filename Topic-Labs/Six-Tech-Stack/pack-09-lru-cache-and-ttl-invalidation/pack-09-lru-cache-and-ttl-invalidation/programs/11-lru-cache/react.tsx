import { useState } from "react";

export function CacheStatusBadge({ hit, ttlSec }: { hit: boolean; ttlSec: number }) {
  const [fresh] = useState(hit);
  return (
    <span role="status">
      {fresh ? `CACHE HIT (TTL ${ttlSec}s)` : "CACHE MISS (Fetched from DB)"}
    </span>
  );
}
