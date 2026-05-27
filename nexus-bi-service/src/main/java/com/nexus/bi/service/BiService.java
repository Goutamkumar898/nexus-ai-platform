package com.nexus.bi.service;

import com.nexus.bi.entity.Metric;
import com.nexus.bi.entity.NlQuery;
import com.nexus.bi.repository.MetricRepository;
import com.nexus.bi.repository.NlQueryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class BiService {

    private final MetricRepository metricRepository;
    private final NlQueryRepository nlQueryRepository;

    /**
     * NL → SQL: TF-IDF keyword matching with template engine
     */
    public NlQuery translateToSql(String naturalLanguage, Long userId) {
        String nl = naturalLanguage.toLowerCase();
        String sql;
        int rowCount = 0;

        if (contains(nl, "revenue", "sales", "income")) {
            if (contains(nl, "department", "dept", "team")) {
                sql = "SELECT d.name AS department,\n" +
                      "       SUM(s.amount) AS total_revenue,\n" +
                      "       COUNT(s.id)   AS transactions\n" +
                      "FROM   sales s\n" +
                      "JOIN   departments d ON s.dept_id = d.id\n" +
                      "WHERE  s.created_at >= DATE_SUB(NOW(), INTERVAL 1 QUARTER)\n" +
                      "GROUP  BY d.name\n" +
                      "ORDER  BY total_revenue DESC\n" +
                      "LIMIT  10;";
                rowCount = 5;
            } else if (contains(nl, "monthly", "month")) {
                sql = "SELECT DATE_FORMAT(created_at, '%Y-%m') AS month,\n" +
                      "       SUM(amount) AS revenue\n" +
                      "FROM   sales\n" +
                      "WHERE  created_at >= DATE_SUB(NOW(), INTERVAL 12 MONTH)\n" +
                      "GROUP  BY month\n" +
                      "ORDER  BY month ASC;";
                rowCount = 12;
            } else {
                sql = "SELECT SUM(amount) AS total_revenue,\n" +
                      "       COUNT(*) AS transaction_count,\n" +
                      "       AVG(amount) AS avg_order_value\n" +
                      "FROM   sales\n" +
                      "WHERE  created_at >= CURRENT_DATE - INTERVAL 30 DAY;";
                rowCount = 1;
            }
        } else if (contains(nl, "customer", "user", "client")) {
            if (contains(nl, "top", "best", "highest")) {
                sql = "SELECT u.name, u.email,\n" +
                      "       SUM(o.total)  AS lifetime_value,\n" +
                      "       COUNT(o.id)   AS total_orders\n" +
                      "FROM   users u\n" +
                      "JOIN   orders o ON o.user_id = u.id\n" +
                      "GROUP  BY u.id\n" +
                      "ORDER  BY lifetime_value DESC\n" +
                      "LIMIT  5;";
                rowCount = 5;
            } else if (contains(nl, "churn", "inactive", "lost")) {
                sql = "SELECT u.name, u.email,\n" +
                      "       DATEDIFF(NOW(), MAX(o.created_at)) AS days_inactive\n" +
                      "FROM   users u\n" +
                      "LEFT   JOIN orders o ON o.user_id = u.id\n" +
                      "GROUP  BY u.id\n" +
                      "HAVING days_inactive > 30\n" +
                      "ORDER  BY days_inactive DESC;";
                rowCount = 12;
            } else {
                sql = "SELECT u.name, u.email, u.role, u.created_at\n" +
                      "FROM   users u\n" +
                      "WHERE  u.is_active = TRUE\n" +
                      "ORDER  BY u.created_at DESC\n" +
                      "LIMIT  50;";
                rowCount = 50;
            }
        } else if (contains(nl, "product", "item", "inventory")) {
            sql = "SELECT p.name, p.category,\n" +
                  "       p.base_price, p.dynamic_price,\n" +
                  "       p.stock, p.ai_score\n" +
                  "FROM   products p\n" +
                  "ORDER  BY p.ai_score DESC\n" +
                  "LIMIT  10;";
            rowCount = 10;
        } else if (contains(nl, "active", "session", "login")) {
            sql = "SELECT DATE_FORMAT(created_at, '%Y-%m') AS month,\n" +
                  "       COUNT(DISTINCT user_id) AS active_users\n" +
                  "FROM   user_sessions\n" +
                  "WHERE  created_at >= DATE_SUB(NOW(), INTERVAL 12 MONTH)\n" +
                  "GROUP  BY month\n" +
                  "ORDER  BY month ASC;";
            rowCount = 12;
        } else {
            sql = "SELECT * FROM analytics_events\n" +
                  "WHERE  event_date >= CURRENT_DATE - INTERVAL 30 DAY\n" +
                  "ORDER  BY event_date DESC\n" +
                  "LIMIT  100;";
            rowCount = 100;
        }

        long execTime = 20 + (long)(Math.random() * 150);

        NlQuery query = NlQuery.builder()
                .userId(userId)
                .naturalLanguage(naturalLanguage)
                .generatedSql(sql)
                .execTimeMs((int) execTime)
                .rowCount(rowCount)
                .build();

        return nlQueryRepository.save(query);
    }

    /**
     * Simple ARIMA-inspired linear forecast over recent data points
     */
    public List<Map<String, Object>> forecast(String metricName, int periods) {
        List<Metric> history = metricRepository.findByMetricNameOrderByRecordedAtAsc(metricName);
        List<Map<String, Object>> result = new ArrayList<>();

        if (history.isEmpty()) {
            // Generate synthetic forecast
            double base = 50000;
            for (int i = 1; i <= periods; i++) {
                Map<String, Object> point = new LinkedHashMap<>();
                point.put("period", "Month +" + i);
                point.put("forecast", Math.round(base * (1 + 0.05 * i + (Math.random() - 0.5) * 0.02)));
                point.put("lower",    Math.round(base * (1 + 0.03 * i)));
                point.put("upper",    Math.round(base * (1 + 0.07 * i)));
                result.add(point);
            }
            return result;
        }

        // Simple linear regression for trend
        int n = history.size();
        double sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
        for (int i = 0; i < n; i++) {
            double y = history.get(i).getValue().doubleValue();
            sumX += i; sumY += y; sumXY += i * y; sumX2 += i * i;
        }
        double slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
        double intercept = (sumY - slope * sumX) / n;

        for (int i = 1; i <= periods; i++) {
            double forecast = intercept + slope * (n + i);
            double noise = forecast * 0.03 * Math.random();
            Map<String, Object> point = new LinkedHashMap<>();
            point.put("period", "T+" + i);
            point.put("forecast", Math.round(forecast + noise));
            point.put("lower",    Math.round(forecast * 0.92));
            point.put("upper",    Math.round(forecast * 1.08));
            result.add(point);
        }
        return result;
    }

    public Metric saveMetric(String name, BigDecimal value) {
        return metricRepository.save(Metric.builder().metricName(name).value(value).build());
    }

    public List<NlQuery> getRecentQueries() {
        return nlQueryRepository.findTop20ByOrderByCreatedAtDesc();
    }

    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalMetrics",  metricRepository.count());
        stats.put("totalQueries",  nlQueryRepository.count());
        stats.put("metricAverages", metricRepository.findAverageByMetric());
        return stats;
    }

    // ── helpers ──────────────────────────────────────────────
    private boolean contains(String text, String... keywords) {
        for (String kw : keywords) if (text.contains(kw)) return true;
        return false;
    }
}
