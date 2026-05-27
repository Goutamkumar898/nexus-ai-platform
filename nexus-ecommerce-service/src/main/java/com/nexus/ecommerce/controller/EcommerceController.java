package com.nexus.ecommerce.controller;

import com.nexus.ecommerce.entity.Product;
import com.nexus.ecommerce.service.EcommerceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ecommerce")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class EcommerceController {

    private final EcommerceService ecommerceService;

    @GetMapping("/products")
    public ResponseEntity<List<Product>> getProducts() {
        return ResponseEntity.ok(ecommerceService.getAllProducts());
    }

    @PostMapping("/products")
    public ResponseEntity<Product> addProduct(@RequestBody Product product) {
        return ResponseEntity.ok(ecommerceService.saveProduct(product));
    }

    @GetMapping("/recommendations")
    public ResponseEntity<List<Map<String, Object>>> getRecommendations(
            @RequestParam Long userId,
            @RequestParam(defaultValue = "HYBRID") String algorithm) {
        return ResponseEntity.ok(ecommerceService.getRecommendations(userId, algorithm));
    }

    @PostMapping("/pricing/recalculate")
    public ResponseEntity<List<Product>> recalculatePrices() {
        return ResponseEntity.ok(ecommerceService.recalculateDynamicPrices());
    }

    @GetMapping("/churn")
    public ResponseEntity<Map<String, Object>> churnPrediction(
            @RequestParam Long userId,
            @RequestParam(defaultValue = "30") int daysInactive,
            @RequestParam(defaultValue = "500") double totalSpend,
            @RequestParam(defaultValue = "3") int orderCount) {
        return ResponseEntity.ok(ecommerceService.predictChurn(userId, daysInactive, totalSpend, orderCount));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(ecommerceService.getStats());
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "nexus-ecommerce-service"));
    }
}
