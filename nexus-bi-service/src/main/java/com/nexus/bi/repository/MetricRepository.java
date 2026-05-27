package com.nexus.bi.repository;

import com.nexus.bi.entity.Metric;
import com.nexus.bi.entity.NlQuery;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface MetricRepository extends JpaRepository<Metric, Long> {
    List<Metric> findByMetricNameOrderByRecordedAtAsc(String metricName);

    @Query("SELECT m.metricName, AVG(m.value) FROM Metric m GROUP BY m.metricName")
    List<Object[]> findAverageByMetric();
}

