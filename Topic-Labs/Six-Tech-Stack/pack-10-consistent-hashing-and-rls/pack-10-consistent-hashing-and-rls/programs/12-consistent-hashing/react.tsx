export function ShardRoutingBadge({ tenantId, shard }: { tenantId: string; shard: string }) {
  return <span role="status">Tenant <code>{tenantId}</code> routed to <strong>{shard}</strong></span>;
}
