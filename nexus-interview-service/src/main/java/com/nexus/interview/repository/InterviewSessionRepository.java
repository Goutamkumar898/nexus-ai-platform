package com.nexus.interview.repository;

import com.nexus.interview.entity.InterviewSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface InterviewSessionRepository extends JpaRepository<InterviewSession, Long> {
    List<InterviewSession> findByUserIdOrderByCreatedAtDesc(Long userId);

    @Query("SELECT AVG(s.overallScore) FROM InterviewSession s WHERE s.userId = :userId")
    Double findAverageScoreByUser(Long userId);
}
