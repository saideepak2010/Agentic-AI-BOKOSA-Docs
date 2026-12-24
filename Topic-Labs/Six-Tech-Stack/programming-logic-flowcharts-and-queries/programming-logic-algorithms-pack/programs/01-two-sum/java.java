// Java 25 — Two-Sum Hash Map
// Time: O(n) | Space: O(n)
import java.util.HashMap;
import java.util.Map;

public final class ParcelMatcher {
    public static int[] twoSum(int[] weights, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < weights.length; i++) {
            int need = target - weights[i];
            if (seen.containsKey(need))
                return new int[]{ seen.get(need), i };
            seen.put(weights[i], i);
        }
        return null;
    }
}
