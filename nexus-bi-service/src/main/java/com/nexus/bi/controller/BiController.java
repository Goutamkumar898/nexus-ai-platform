package com.nexus.bi.controller;

import com.nexus.bi.entity.NlQuery;
import com.nexus.bi.service.BiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bi")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class BiController {

    private final BiService biService;

    @PostMapping("/nl-to-sql")
    public ResponseEntity<NlQuery> nlToSql(
            @RequestParam String query,
            @RequestParam(defaultValue = "1") Long userId) {
        return ResponseEntity.ok(biService.translateToSql(query, userId));
    }

    @GetMapping("/forecast")
    public ResponseEntity<List<Map<String, Object>>> forecast(
            @RequestParam(defaultValue = "revenue") String metric,
            @RequestParam(defaultValue = "6") int periods) {
        return ResponseEntity.ok(biService.forecast(metric, periods));
    }

    @PostMapping("/metrics")
    public ResponseEntity<Map<String, Object>> saveMetric(
            @RequestParam String name,
            @RequestParam BigDecimal value) {
        biService.saveMetric(name, value);
        return ResponseEntity.ok(Map.of("status", "saved", "metric", name, "value", value));
    }

    @GetMapping("/queries/recent")
    public ResponseEntity<List<NlQuery>> getRecentQueries() {
        return ResponseEntity.ok(biService.getRecentQueries());
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(biService.getStats());
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "nexus-bi-service"));
    }
}
