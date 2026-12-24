// Java 25 — Synchronized Atomic Checkout Logic (replace lock with @Transactional DB in prod)
import java.math.BigDecimal;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class CheckoutService {
    private final Map<Long, Integer> stock = new ConcurrentHashMap<>(Map.of(1L, 5));
    private final Map<Long, BigDecimal> prices = Map.of(1L, new BigDecimal("125.00"));
    private final Map<String, Map<String, Object>> orders = new ConcurrentHashMap<>();

    public synchronized Map<String, Object> placeOrder(long productId, int qty, String key) {
        if (qty <= 0 || key == null || key.isBlank()) throw new IllegalArgumentException("Invalid input");
        if (orders.containsKey(key)) return orders.get(key);
        Integer available = stock.get(productId);
        if (available == null) throw new IllegalStateException("404 Product missing");
        if (available < qty) throw new IllegalStateException("409 Insufficient stock");
        stock.put(productId, available - qty);
        Map<String, Object> order = Map.of("orderId", orders.size() + 1L, "unitPrice", prices.get(productId), "qty", qty);
        orders.put(key, order);
        return order;
    }
}
