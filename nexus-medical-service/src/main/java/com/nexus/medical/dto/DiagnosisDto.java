package com.nexus.medical.dto;

import lombok.*;
import java.util.List;

public class DiagnosisDto {

    @Data
    public static class DiagnosisRequest {
        private Long userId;
        private List<String> symptoms;
        private Integer age;
        private String gender;
    }

    @Data @Builder
    public static class DiagnosisResponse {
        private Long id;
        private String predictedDisease;
        private Double confidenceScore;
        private String riskLevel;
        private List<String> recommendedDrugs;
        private String advice;
        private List<PredictionEntry> topPredictions;
    }

    @Data @AllArgsConstructor
    public static class PredictionEntry {
        private String disease;
        private Double score;
    }
}
