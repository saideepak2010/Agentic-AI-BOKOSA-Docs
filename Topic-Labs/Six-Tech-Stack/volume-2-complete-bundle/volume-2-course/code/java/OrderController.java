package com.parcelverse.api;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class OrderController {
    record CreateOrderRequest(long productId, int quantity) {}

    @GetMapping("/products/{id}")
    public ResponseEntity<?> getProduct(@PathVariable long id) {
        if (id != 1L) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(Map.of("id", 1L, "name", "Parcel Box", "price", new BigDecimal("125.00"), "stock", 5));
    }

    @PostMapping("/orders")
    public ResponseEntity<?> createOrder(
            @RequestHeader(value = "Idempotency-Key", required = false) String idempotencyKey,
            @RequestBody CreateOrderRequest req) {
        if (req.quantity() <= 0) return ResponseEntity.badRequest().body(Map.of("error", "quantity must be > 0"));
        if (req.productId() != 1L) return ResponseEntity.notFound().build();
        if (req.quantity() > 5) return ResponseEntity.status(409).body(Map.of("error", "insufficient inventory"));
        return ResponseEntity.status(201).body(Map.of(
            "orderId", 101L,
            "productId", req.productId(),
            "quantity", req.quantity(),
            "unitPrice", new BigDecimal("125.00"),
            "status", "RESERVED",
            "idempotencyKey", idempotencyKey == null ? "missing-key" : idempotencyKey
        ));
    }
}
