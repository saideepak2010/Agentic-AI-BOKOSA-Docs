# Python 3.12+ — BFS (deque) & DFS (stack)
# Time: O(V + E) | Space: O(V)
from collections import deque

def bfs(graph: dict[str, list[str]], start: str) -> list[str]:
    visited = {start}
    queue = deque([start])
    order: list[str] = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for nxt in graph.get(node, []):
            if nxt not in visited:
                visited.add(nxt)
                queue.append(nxt)
    return order

def dfs(graph: dict[str, list[str]], start: str) -> list[str]:
    visited: set[str] = set()
    stack = [start]
    order: list[str] = []
    while stack:
        node = stack.pop()
        if node in visited:
            continue
        visited.add(node)
        order.append(node)
        for nxt in reversed(graph.get(node, [])):
            if nxt not in visited:
                stack.append(nxt)
    return order
