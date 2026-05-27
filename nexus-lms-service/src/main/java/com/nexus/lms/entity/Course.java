package com.nexus.lms.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "courses")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class Course {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 200)
    private String title;
    @Column(columnDefinition = "TEXT")
    private String description;
    @Column(name = "topic_graph", columnDefinition = "JSON")
    private String topicGraph;
    @Column(name = "total_topics")
    private Integer totalTopics;
    @Column(name = "difficulty_level")
    @Enumerated(EnumType.STRING)
    private Difficulty difficulty;
    private String instructor;
    @Column(name = "is_active")
    private boolean active = true;
    public enum Difficulty { BEGINNER, INTERMEDIATE, ADVANCED }
}
