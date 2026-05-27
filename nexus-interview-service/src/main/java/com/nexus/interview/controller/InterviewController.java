package com.nexus.interview.controller;

import com.nexus.interview.entity.InterviewSession;
import com.nexus.interview.service.InterviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/interview")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class InterviewController {

    private final InterviewService interviewService;

    @PostMapping("/analyze")
    public ResponseEntity<Map<String, Object>> analyzeAnswer(
            @RequestParam String answer,
            @RequestParam(defaultValue = "") String question,
            @RequestParam(defaultValue = "1") Long userId) {
        return ResponseEntity.ok(interviewService.analyzeAnswer(answer, question, userId));
    }

    @PostMapping("/session/save")
    public ResponseEntity<InterviewSession> saveSession(
            @RequestParam Long userId,
            @RequestParam(defaultValue = "Software Engineer") String jobTitle,
            @RequestParam(defaultValue = "") String transcript,
            @RequestParam double overallScore,
            @RequestParam(defaultValue = "0") int fillerCount) {
        return ResponseEntity.ok(interviewService.saveSession(userId, jobTitle, transcript, overallScore, fillerCount));
    }

    @GetMapping("/sessions/{userId}")
    public ResponseEntity<List<InterviewSession>> getUserSessions(@PathVariable Long userId) {
        return ResponseEntity.ok(interviewService.getUserSessions(userId));
    }

    @GetMapping("/stats/{userId}")
    public ResponseEntity<Map<String, Object>> getStats(@PathVariable Long userId) {
        return ResponseEntity.ok(interviewService.getStats(userId));
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "nexus-interview-service"));
    }
}
