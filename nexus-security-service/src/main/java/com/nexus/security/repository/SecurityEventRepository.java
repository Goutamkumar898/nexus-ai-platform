package com.nexus.security.repository;

import com.nexus.security.entity.SecurityEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface SecurityEventRepository extends JpaRepository<SecurityEvent, Long> {
    List<SecurityEvent> findTop20ByOrderByLoggedAtDesc();
    List<SecurityEvent> findByAnomalyTrueOrderByLoggedAtDesc();
    long countByAnomalyTrue();

    @Query("SELECT e.eventType, COUNT(e) FROM SecurityEvent e GROUP BY e.eventType")
    List<Object[]> countByType();
}
