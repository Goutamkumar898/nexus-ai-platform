package com.nexus.medical.controller;

import com.nexus.medical.dto.DiagnosisDto;
import com.nexus.medical.entity.Diagnosis;
import com.nexus.medical.service.DiagnosisService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/medical")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class MedicalController {

    private final DiagnosisService diagnosisService;

    @PostMapping("/diagnose")
    public ResponseEntity<DiagnosisDto.DiagnosisResponse> diagnose(@RequestBody DiagnosisDto.DiagnosisRequest request) {
        return ResponseEntity.ok(diagnosisService.analyze(request));
    }

    @GetMapping("/diagnoses/recent")
    public ResponseEntity<List<Diagnosis>> getRecent() {
        return ResponseEntity.ok(diagnosisService.getRecentDiagnoses());
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(diagnosisService.getStats());
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "nexus-medical-service", "ai", "active"));
    }
}
