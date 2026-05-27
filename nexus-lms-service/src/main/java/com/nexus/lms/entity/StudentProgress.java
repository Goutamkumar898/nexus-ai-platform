package com.nexus.lms.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "student_progress")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class StudentProgress {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "user_id")
    private Long userId;
    @ManyToOne
    @JoinColumn(name = "course_id")
    private Course course;
    @Column(name = "knowledge_gaps", columnDefinition = "JSON")
    private String knowledgeGaps;
    @Column(name = "risk_score")
    private Double riskScore;
    @Column(name = "completion_pct")
    private Integer completionPct = 0;
    @Column(name = "quiz_score")
    private Double quizScore;
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    @PrePersist @PreUpdate
    protected void onUpdate() { updatedAt = LocalDateTime.now(); }
}
