package com.nexus.document.controller;

import com.nexus.document.entity.Document;
import com.nexus.document.service.DocumentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/document")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;

    @PostMapping("/analyze")
    public ResponseEntity<Map<String, Object>> analyzeText(
            @RequestParam String text,
            @RequestParam(defaultValue = "1") Long userId,
            @RequestParam(required = false) String fileName) {
        return ResponseEntity.ok(documentService.analyzeText(text, userId, fileName));
    }

    @GetMapping("/recent")
    public ResponseEntity<List<Document>> getRecent() {
        return ResponseEntity.ok(documentService.getRecentDocuments());
    }

    @GetMapping("/fraud-alerts")
    public ResponseEntity<List<Document>> getFraudAlerts() {
        return ResponseEntity.ok(documentService.getFraudAlerts());
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(documentService.getStats());
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "nexus-document-service"));
    }
}
