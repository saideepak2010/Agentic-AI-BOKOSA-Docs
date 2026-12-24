# Python 3.12+ — Two-Sum Hash Map
# Time: O(n) | Space: O(n)
def two_sum(weights: list[int], target: int) -> tuple[int, int] | None:
    seen: dict[int, int] = {}
    for i, w in enumerate(weights):
        need = target - w
        if need in seen:
            return (seen[need], i)
        seen[w] = i
    return None
