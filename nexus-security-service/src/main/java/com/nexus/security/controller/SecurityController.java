package com.nexus.security.controller;

import com.nexus.security.entity.SecurityEvent;
import com.nexus.security.service.SecurityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/security")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
@EnableScheduling
public class SecurityController {

    private final SecurityService securityService;

    @PostMapping("/log")
    public ResponseEntity<SecurityEvent> logEvent(
            @RequestParam String ip,
            @RequestParam String type,
            @RequestParam(defaultValue = "") String description) {
        return ResponseEntity.ok(securityService.logEvent(ip, SecurityEvent.EventType.valueOf(type), description));
    }

    @GetMapping("/events/recent")
    public ResponseEntity<List<SecurityEvent>> getRecent() {
        return ResponseEntity.ok(securityService.getRecentEvents());
    }

    @GetMapping("/events/anomalies")
    public ResponseEntity<List<SecurityEvent>> getAnomalies() {
        return ResponseEntity.ok(securityService.getAnomalies());
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(securityService.getStats());
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "nexus-security-service"));
    }
}
