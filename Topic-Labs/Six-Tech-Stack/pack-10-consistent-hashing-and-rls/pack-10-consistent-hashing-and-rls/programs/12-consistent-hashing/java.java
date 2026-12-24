// Java 25 — Consistent Hash Ring with Virtual Nodes
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.*;

public final class ConsistentHashRing {
    private final NavigableMap<Long, String> ring = new TreeMap<>();

    public ConsistentHashRing(List<String> nodes, int replicas) {
        for (String node : nodes) {
            for (int i = 0; i < replicas; i++) {
                ring.put(hash(node + "#" + i), node);
            }
        }
    }

    public String getNode(String key) {
        if (ring.isEmpty()) throw new IllegalStateException("Ring is empty");
        long h = hash(key);
        Map.Entry<Long, String> entry = ring.ceilingEntry(h);
        return entry != null ? entry.getValue() : ring.firstEntry().getValue();
    }

    private static long hash(String input) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] d = md.digest(input.getBytes(StandardCharsets.UTF_8));
            return ((long) (d[0] & 0xFF) << 24) | ((long) (d[1] & 0xFF) << 16)
                 | ((long) (d[2] & 0xFF) << 8) | (d[3] & 0xFF);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}
