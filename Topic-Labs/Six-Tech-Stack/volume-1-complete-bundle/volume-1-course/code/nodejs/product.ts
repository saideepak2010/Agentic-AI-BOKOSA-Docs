export interface Product {
  readonly id: number;
  readonly name: string;
  readonly unitPriceCents: number;
}

export function lineTotalCents(product: Product, quantity: number): number {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new RangeError("Quantity must be a positive integer");
  }
  return product.unitPriceCents * quantity;
}

export function twoSum(weights: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>();
  for (let i = 0; i < weights.length; i++) {
    const need = target - weights[i];
    if (seen.has(need)) return [seen.get(need)!, i];
    seen.set(weights[i], i);
  }
  return null;
}
