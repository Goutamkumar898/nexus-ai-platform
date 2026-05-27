package com.nexus.lms.controller;

import com.nexus.lms.entity.Course;
import com.nexus.lms.service.LmsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/lms")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class LmsController {

    private final LmsService lmsService;

    @GetMapping("/courses")
    public ResponseEntity<List<Course>> getCourses() {
        return ResponseEntity.ok(lmsService.getAllCourses());
    }

    @PostMapping("/courses")
    public ResponseEntity<Course> createCourse(@RequestBody Course course) {
        return ResponseEntity.ok(lmsService.saveCourse(course));
    }

    @GetMapping("/quiz/generate")
    public ResponseEntity<List<Map<String, Object>>> generateQuiz(
            @RequestParam String topic,
            @RequestParam(required = false) Double lastScore) {
        return ResponseEntity.ok(lmsService.generateQuiz(topic, lastScore));
    }

    @GetMapping("/dropout-risk")
    public ResponseEntity<Map<String, Object>> dropoutRisk(
            @RequestParam int daysInactive,
            @RequestParam double completion,
            @RequestParam double quizScore) {
        double risk = lmsService.predictDropoutRisk(daysInactive, completion, quizScore);
        return ResponseEntity.ok(Map.of("riskScore", risk, "level", risk > 70 ? "HIGH" : risk > 40 ? "MEDIUM" : "LOW"));
    }

    @PostMapping("/learning-path")
    public ResponseEntity<Map<String, Object>> getLearningPath(@RequestBody Map<String, List<String>> body) {
        List<String> path = lmsService.generateLearningPath(body.getOrDefault("weakTopics", List.of()));
        return ResponseEntity.ok(Map.of("path", path, "totalSteps", path.size()));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(lmsService.getStats());
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "nexus-lms-service"));
    }
}
