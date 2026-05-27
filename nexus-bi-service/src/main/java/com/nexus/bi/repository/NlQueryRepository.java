package com.nexus.bi.repository;

import com.nexus.bi.entity.NlQuery;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NlQueryRepository extends JpaRepository<NlQuery, Long> {
    List<NlQuery> findTop20ByOrderByCreatedAtDesc();
}
