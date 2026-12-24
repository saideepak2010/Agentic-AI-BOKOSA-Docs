// Node.js / TypeScript — Consistent Hash Ring with Virtual Nodes
import crypto from "node:crypto";

export class ConsistentHashRing {
  private ring = new Map<number, string>();
  private keys: number[] = [];

  constructor(nodes: string[], replicas = 100) {
    for (const node of nodes) {
      for (let i = 0; i < replicas; i++) {
        const h = this.hash(`${node}#${i}`);
        this.ring.set(h, node);
      }
    }
    this.keys = [...this.ring.keys()].sort((a, b) => a - b);
  }

  getNode(key: string): string {
    if (this.keys.length === 0) throw new Error("Ring is empty");
    const h = this.hash(key);
    let lo = 0, hi = this.keys.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.keys[mid] < h) lo = mid + 1;
      else hi = mid;
    }
    return this.ring.get(this.keys[lo % this.keys.length])!;
  }

  private hash(val: string): number {
    return crypto.createHash("sha256").update(val).digest().readUInt32BE(0);
  }
}
