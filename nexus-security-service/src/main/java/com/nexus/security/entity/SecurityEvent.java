package com.nexus.security.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "security_events")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class SecurityEvent {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id")
    private Long userId;

    @Enumerated(EnumType.STRING)
    @Column(name = "event_type")
    private EventType eventType;

    @Column(name = "ip_address", length = 50)
    private String ipAddress;

    @Column(name = "threat_score")
    private Double threatScore;

    @Column(name = "is_anomaly")
    private boolean anomaly;

    @Column(name = "description", length = 500)
    private String description;

    @Column(name = "logged_at")
    private LocalDateTime loggedAt;

    @PrePersist
    protected void onCreate() { loggedAt = LocalDateTime.now(); }

    public enum EventType { LOGIN, API_CALL, FILE_ACCESS, ANOMALY, BRUTE_FORCE, SQL_INJECTION, PORT_SCAN }
}
