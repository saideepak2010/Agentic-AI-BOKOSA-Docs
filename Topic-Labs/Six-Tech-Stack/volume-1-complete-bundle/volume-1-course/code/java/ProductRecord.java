import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

public record Product(long id, String name, BigDecimal unitPrice) {
    public BigDecimal lineTotal(int quantity) {
        if (quantity <= 0) throw new IllegalArgumentException("Quantity must be > 0");
        return unitPrice.multiply(BigDecimal.valueOf(quantity));
    }

    public static int[] twoSum(int[] weights, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < weights.length; i++) {
            int need = target - weights[i];
            if (seen.containsKey(need)) return new int[]{ seen.get(need), i };
            seen.put(weights[i], i);
        }
        return null;
    }
}
