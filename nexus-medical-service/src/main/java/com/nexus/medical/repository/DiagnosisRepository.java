package com.nexus.medical.repository;

import com.nexus.medical.entity.Diagnosis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface DiagnosisRepository extends JpaRepository<Diagnosis, Long> {
    List<Diagnosis> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Diagnosis> findByRiskLevelOrderByCreatedAtDesc(Diagnosis.RiskLevel riskLevel);

    @Query("SELECT d.predictedDisease, COUNT(d) as cnt FROM Diagnosis d GROUP BY d.predictedDisease ORDER BY cnt DESC")
    List<Object[]> findDiseaseFrequency();

    @Query("SELECT COUNT(d) FROM Diagnosis d WHERE d.riskLevel = :risk")
    long countByRiskLevel(Diagnosis.RiskLevel risk);
}
