package com.nexus.security.service;

import com.nexus.security.entity.SecurityEvent;
import com.nexus.security.repository.SecurityEventRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class SecurityService {

    private final SecurityEventRepository eventRepository;
    private final Map<String, List<Long>> ipEventTimes = new HashMap<>();

    // Isolation-Forest inspired anomaly score
    public double computeAnomalyScore(String ip, int requestCount, double unusualHour) {
        double score = 0;
        if (requestCount > 100) score += 40;
        else if (requestCount > 50) score += 20;
        if (unusualHour < 5 || unusualHour > 23) score += 15;
        List<Long> times = ipEventTimes.getOrDefault(ip, new ArrayList<>());
        if (times.size() > 5) {
            long span = times.get(times.size() - 1) - times.get(0);
            if (span < 60000) score += 35; // fast requests
        }
        return Math.min(100.0, score + new Random().nextDouble() * 10);
    }

    public SecurityEvent logEvent(String ip, SecurityEvent.EventType type, String description) {
        double score = computeAnomalyScore(ip, new Random().nextInt(150), new Date().getHours());
        SecurityEvent event = SecurityEvent.builder()
                .ipAddress(ip)
                .eventType(type)
                .threatScore(score)
                .anomaly(score > 60)
                .description(description)
                .build();
        event = eventRepository.save(event);
        if (score > 80) log.warn("HIGH THREAT from {} score={}", ip, score);
        return event;
    }

    public List<SecurityEvent> getRecentEvents() {
        return eventRepository.findTop20ByOrderByLoggedAtDesc();
    }

    public List<SecurityEvent> getAnomalies() {
        return eventRepository.findByAnomalyTrueOrderByLoggedAtDesc();
    }

    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", eventRepository.count());
        stats.put("anomalies", eventRepository.countByAnomalyTrue());
        stats.put("byType", eventRepository.countByType());
        return stats;
    }

    // Simulate background threat scanning
    @Scheduled(fixedDelay = 30000)
    public void simulateScan() {
        String[] ips = {"192.168.1.10", "10.0.0.44", "172.16.0.5", "185.220.101.3"};
        SecurityEvent.EventType[] types = SecurityEvent.EventType.values();
        String ip = ips[new Random().nextInt(ips.length)];
        SecurityEvent.EventType type = types[new Random().nextInt(types.length)];
        logEvent(ip, type, "Automated scan event");
    }
}
