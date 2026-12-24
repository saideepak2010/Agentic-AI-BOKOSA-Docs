export function FallbackStatusBanner({ degraded }: { degraded: boolean }) {
  if (!degraded) return null;
  return (
    <div role="status">
      Payment or shipping service is temporarily degraded. Please retry in a moment.
    </div>
  );
}
