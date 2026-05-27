package com.nexus.medical.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "diagnoses")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class Diagnosis {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id")
    private Long userId;

    @Column(columnDefinition = "JSON")
    private String symptoms;

    @Column(name = "predicted_disease", length = 200)
    private String predictedDisease;

    @Column(name = "confidence_score")
    private Double confidenceScore;

    @Column(name = "risk_level")
    @Enumerated(EnumType.STRING)
    private RiskLevel riskLevel;

    @Column(name = "recommended_drugs", columnDefinition = "TEXT")
    private String recommendedDrugs;

    @Column(name = "doctor_advice", columnDefinition = "TEXT")
    private String doctorAdvice;

    @Column(name = "patient_age")
    private Integer patientAge;

    @Column(name = "patient_gender", length = 10)
    private String patientGender;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() { createdAt = LocalDateTime.now(); }

    public enum RiskLevel { LOW, MEDIUM, HIGH }
}
