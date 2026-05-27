package com.nexus.document.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "documents")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class Document {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id")
    private Long userId;

    @Column(name = "file_name", length = 300)
    private String fileName;

    @Column(name = "file_path", length = 500)
    private String filePath;

    @Enumerated(EnumType.STRING)
    @Column(name = "doc_type")
    private DocType docType;

    @Column(name = "extracted_text", columnDefinition = "LONGTEXT")
    private String extractedText;

    @Column(columnDefinition = "JSON")
    private String entities;

    @Column(columnDefinition = "TEXT")
    private String summary;

    @Column(name = "fraud_score")
    private Double fraudScore;

    @Column(name = "word_count")
    private Integer wordCount;

    @Column(name = "confidence")
    private Double confidence;

    @Column(name = "processed")
    private Boolean processed = false;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() { createdAt = LocalDateTime.now(); }

    public enum DocType { INVOICE, CONTRACT, RESUME, REPORT, LEGAL, OTHER }
}
