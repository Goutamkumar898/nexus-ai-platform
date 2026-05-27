package com.nexus.bi.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "nl_queries")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class NlQuery {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id")
    private Long userId;

    @Column(name = "natural_language", columnDefinition = "TEXT")
    private String naturalLanguage;

    @Column(name = "generated_sql", columnDefinition = "TEXT")
    private String generatedSql;

    @Column(name = "result_json", columnDefinition = "LONGTEXT")
    private String resultJson;

    @Column(name = "exec_time_ms")
    private Integer execTimeMs;

    @Column(name = "row_count")
    private Integer rowCount;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() { createdAt = LocalDateTime.now(); }
}
