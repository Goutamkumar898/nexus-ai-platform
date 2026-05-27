package com.nexus.document.repository;

import com.nexus.document.entity.Document;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface DocumentRepository extends JpaRepository<Document, Long> {
    List<Document> findTop20ByOrderByCreatedAtDesc();
    List<Document> findByFraudScoreGreaterThanOrderByFraudScoreDesc(double threshold);

    @Query("SELECT d.docType, COUNT(d) FROM Document d GROUP BY d.docType")
    List<Object[]> countByDocType();
}
