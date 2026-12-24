import { useState } from "react";

export function RateLimitBanner({ retryAfterSec }: { retryAfterSec: number | null }) {
  const [dismissed, setDismissed] = useState(false);
  if (!retryAfterSec || dismissed) return null;
  return (
    <div role="alert">
      Rate limit reached (429). Retry after {retryAfterSec}s.
      <button onClick={() => setDismissed(true)}>Dismiss</button>
    </div>
  );
}
