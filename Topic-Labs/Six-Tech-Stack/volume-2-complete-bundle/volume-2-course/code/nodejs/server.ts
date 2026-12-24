import express, { NextFunction, Request, Response } from "express";
import crypto from "node:crypto";
import { z } from "zod";

const app = express();
app.use(express.json());

app.use((req: Request, res: Response, next: NextFunction) => {
  const corrId = req.header("x-correlation-id") ?? crypto.randomUUID();
  res.setHeader("x-correlation-id", corrId);
  next();
});

const CreateOrderSchema = z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().positive(),
});

app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  if (id !== 1) return res.status(404).json({ error: "Not found" });
  return res.json({ id: 1, name: "Parcel Box", price: 125.0, stock: 5 });
});

app.post("/api/orders", (req, res) => {
  const parsed = CreateOrderSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  if (parsed.data.productId !== 1) return res.status(404).json({ error: "Not found" });
  if (parsed.data.quantity > 5) return res.status(409).json({ error: "Insufficient inventory" });
  return res.status(201).json({
    orderId: 101,
    productId: 1,
    quantity: parsed.data.quantity,
    unitPrice: 125.0,
    status: "RESERVED",
    idempotencyKey: req.header("idempotency-key") ?? "missing-key",
  });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  res.status(500).json({ error: "Internal server error" });
});

app.listen(3000);
