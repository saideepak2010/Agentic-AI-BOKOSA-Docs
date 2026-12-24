# Python 3.12+ — Consistent Hash Ring with Virtual Nodes
import bisect, hashlib

class ConsistentHashRing:
    def __init__(self, nodes: list[str], replicas: int = 100) -> None:
        self._ring: dict[int, str] = {}
        for node in nodes:
            for i in range(replicas):
                h = self._hash(f"{node}#{i}")
                self._ring[h] = node
        self._keys = sorted(self._ring.keys())

    def get_node(self, key: str) -> str:
        if not self._keys:
            raise ValueError("Ring is empty")
        h = self._hash(key)
        idx = bisect.bisect_left(self._keys, h) % len(self._keys)
        return self._ring[self._keys[idx]]

    @staticmethod
    def _hash(value: str) -> int:
        digest = hashlib.sha256(value.encode("utf-8")).digest()
        return int.from_bytes(digest[:4], "big")
