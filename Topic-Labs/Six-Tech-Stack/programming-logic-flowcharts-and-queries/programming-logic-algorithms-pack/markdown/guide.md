# Programming Logic, Algorithm Flowcharts & 7-Database Queries

## 1. Two-Sum Algorithm (O(n) Hash Map)
1. Initialize an empty map `seen` (`value -> index`).
2. Iterate through `weights` with index `i`.
3. Compute `need = target - weights[i]`.
4. If `need` exists in `seen`, return `(seen[need], i)`.
5. Otherwise store `seen[weights[i]] = i` and continue.

![Two-Sum Flowchart](../assets/flowcharts/fc-01-two-sum.png)

## 2. Atomic Idempotent Checkout
1. Validate `quantity > 0` and non-empty `Idempotency-Key`.
2. Start a transaction and check whether `idempotency_key` already exists (replay saved order on retry).
3. Run a conditional atomic update (`stock = stock - qty WHERE stock >= qty`).
4. If zero rows update, rollback and return `409 Conflict`.
5. Insert the order using the **database** unit price and commit (`201 Created`).

![Atomic Checkout Flowchart](../assets/flowcharts/fc-02-atomic-checkout.png)
