package com.nexus.ecommerce.service;

import com.nexus.ecommerce.entity.Product;
import com.nexus.ecommerce.entity.Recommendation;
import com.nexus.ecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class EcommerceService {

    private final ProductRepository productRepository;

    // ── Collaborative Filtering (cosine similarity simulation) ──
    public List<Map<String, Object>> getRecommendations(Long userId, String algorithm) {
        List<Product> products = productRepository.findAll();
        if (products.isEmpty()) return List.of();

        // Simulate user preference vector based on userId
        Random rng = new Random(userId);
        Map<Long, Double> scores = new LinkedHashMap<>();
        for (Product p : products) {
            double similarity = 0.5 + rng.nextDouble() * 0.5;
            if ("CONTENT".equals(algorithm)) {
                similarity = p.getAiScore() != null ? p.getAiScore().doubleValue() / 100.0 : similarity;
            }
            scores.put(p.getId(), similarity);
        }

        return products.stream()
                .sorted(Comparator.comparingDouble(p -> -scores.getOrDefault(p.getId(), 0.0)))
                .limit(5)
                .map(p -> {
                    Map<String, Object> rec = new LinkedHashMap<>();
                    rec.put("productId",   p.getId());
                    rec.put("name",        p.getName());
                    rec.put("category",    p.getCategory());
                    rec.put("price",       p.getDynamicPrice() != null ? p.getDynamicPrice() : p.getBasePrice());
                    rec.put("aiScore",     p.getAiScore());
                    rec.put("matchScore",  Math.round(scores.getOrDefault(p.getId(), 0.8) * 100));
                    rec.put("algorithm",   algorithm);
                    return rec;
                })
                .collect(Collectors.toList());
    }

    // ── Reinforcement Learning–inspired dynamic pricing ──
    public List<Product> recalculateDynamicPrices() {
        List<Product> products = productRepository.findAll();
        Random rng = new Random();
        for (Product p : products) {
            double factor;
            int stock = p.getStock() != null ? p.getStock() : 100;
            // Demand elasticity model
            if (stock < 50)       factor = 1.05 + rng.nextDouble() * 0.15; // scarcity premium
            else if (stock > 300) factor = 0.90 + rng.nextDouble() * 0.08; // surplus discount
            else                  factor = 0.97 + rng.nextDouble() * 0.10; // normal range
            BigDecimal newPrice = p.getBasePrice()
                    .multiply(BigDecimal.valueOf(factor))
                    .setScale(2, RoundingMode.HALF_UP);
            p.setDynamicPrice(newPrice);
        }
        return productRepository.saveAll(products);
    }

    // ── Churn prediction (logistic regression proxy) ──
    public Map<String, Object> predictChurn(Long userId, int daysInactive, double totalSpend, int orderCount) {
        double risk = 0;
        if (daysInactive > 60) risk += 45;
        else if (daysInactive > 30) risk += 25;
        else if (daysInactive > 14) risk += 10;

        if (totalSpend < 100) risk += 20;
        else if (totalSpend > 1000) risk -= 15;

        if (orderCount < 2) risk += 20;
        else if (orderCount > 5) risk -= 10;

        risk = Math.min(99.0, Math.max(1.0, risk + (new Random().nextGaussian() * 5)));
        String level = risk > 70 ? "HIGH" : risk > 40 ? "MEDIUM" : "LOW";
        String action = risk > 70
            ? "Send personalized discount coupon immediately"
            : risk > 40
            ? "Trigger re-engagement email campaign"
            : "Monitor — no action required";

        return Map.of("userId", userId, "churnRisk", Math.round(risk * 10.0) / 10.0,
                      "level", level, "recommendedAction", action,
                      "daysInactive", daysInactive);
    }

    public List<Product> getAllProducts() { return productRepository.findAll(); }

    public Product saveProduct(Product p) { return productRepository.save(p); }

    public Map<String, Object> getStats() {
        return Map.of(
            "totalProducts", productRepository.count(),
            "categories",    productRepository.findAll().stream()
                                .map(Product::getCategory).distinct().count()
        );
    }
}
