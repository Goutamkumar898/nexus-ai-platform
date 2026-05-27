package com.nexus.interview.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "interview_sessions")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class InterviewSession {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id")
    private Long userId;

    @Column(name = "job_title", length = 200)
    private String jobTitle;

    @Column(columnDefinition = "LONGTEXT")
    private String transcript;

    @Column(name = "sentiment_scores", columnDefinition = "JSON")
    private String sentimentScores;

    @Column(name = "filler_word_count")
    private Integer fillerWordCount;

    @Column(name = "overall_score")
    private Double overallScore;

    @Column(name = "communication_score")
    private Double communicationScore;

    @Column(name = "confidence_score")
    private Double confidenceScore;

    @Column(name = "clarity_score")
    private Double clarityScore;

    @Column(name = "started_at")
    private LocalDateTime startedAt;

    @Column(name = "ended_at")
    private LocalDateTime endedAt;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() { createdAt = LocalDateTime.now(); }
}
