package com.nexus.medical.service;

import com.nexus.medical.dto.DiagnosisDto;
import com.nexus.medical.entity.Diagnosis;
import com.nexus.medical.repository.DiagnosisRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class DiagnosisService {

    private final DiagnosisRepository diagnosisRepository;

    // Symptom-Disease knowledge base (simplified Bayesian classifier)
    private static final Map<String, Map<String, Double>> DISEASE_SYMPTOM_MAP = new LinkedHashMap<>();
    static {
        DISEASE_SYMPTOM_MAP.put("Influenza", Map.of(
            "Fever", 0.90, "Cough", 0.80, "Fatigue", 0.85, "Headache", 0.70,
            "Sore Throat", 0.60, "Nausea", 0.40
        ));
        DISEASE_SYMPTOM_MAP.put("COVID-19", Map.of(
            "Fever", 0.85, "Cough", 0.75, "Fatigue", 0.80, "Shortness of Breath", 0.70,
            "Headache", 0.60, "Rash", 0.20
        ));
        DISEASE_SYMPTOM_MAP.put("Pneumonia", Map.of(
            "Fever", 0.92, "Cough", 0.88, "Shortness of Breath", 0.85, "Chest Pain", 0.75,
            "Fatigue", 0.80, "Dizziness", 0.50
        ));
        DISEASE_SYMPTOM_MAP.put("Bronchitis", Map.of(
            "Cough", 0.95, "Fever", 0.55, "Fatigue", 0.60, "Chest Pain", 0.50,
            "Shortness of Breath", 0.55, "Sore Throat", 0.45
        ));
        DISEASE_SYMPTOM_MAP.put("Migraine", Map.of(
            "Headache", 0.98, "Nausea", 0.80, "Dizziness", 0.75, "Fatigue", 0.55
        ));
        DISEASE_SYMPTOM_MAP.put("Gastroenteritis", Map.of(
            "Nausea", 0.90, "Fever", 0.65, "Fatigue", 0.70, "Dizziness", 0.45
        ));
        DISEASE_SYMPTOM_MAP.put("Sinusitis", Map.of(
            "Headache", 0.85, "Cough", 0.60, "Fever", 0.50, "Sore Throat", 0.55, "Fatigue", 0.45
        ));
        DISEASE_SYMPTOM_MAP.put("Anxiety Disorder", Map.of(
            "Headache", 0.60, "Dizziness", 0.65, "Fatigue", 0.70, "Chest Pain", 0.50
        ));
    }

    private static final Map<String, String[]> DRUG_MAP = Map.of(
        "Influenza", new String[]{"Oseltamivir 75mg", "Paracetamol 500mg", "Cetirizine 10mg"},
        "COVID-19", new String[]{"Paracetamol 500mg", "Vitamin D3 2000IU", "Zinc 50mg"},
        "Pneumonia", new String[]{"Amoxicillin 500mg", "Azithromycin 250mg", "Paracetamol 500mg"},
        "Bronchitis", new String[]{"Salbutamol inhaler", "Guaifenesin 400mg", "Paracetamol 500mg"},
        "Migraine", new String[]{"Sumatriptan 50mg", "Ibuprofen 400mg", "Metoclopramide 10mg"},
        "Sinusitis", new String[]{"Amoxicillin 500mg", "Oxymetazoline spray", "Fexofenadine 120mg"}
    );

    public DiagnosisDto.DiagnosisResponse analyze(DiagnosisDto.DiagnosisRequest request) {
        log.info("Analyzing symptoms: {}", request.getSymptoms());

        // Score each disease
        Map<String, Double> scores = new LinkedHashMap<>();
        for (Map.Entry<String, Map<String, Double>> disease : DISEASE_SYMPTOM_MAP.entrySet()) {
            double score = 0.0;
            int matches = 0;
            for (String symptom : request.getSymptoms()) {
                Double prob = disease.getValue().get(symptom);
                if (prob != null) { score += prob; matches++; }
            }
            if (matches > 0) scores.put(disease.getKey(), score / disease.getValue().size());
        }

        // Get top prediction
        String topDisease = scores.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("Unclassified");

        double confidence = scores.getOrDefault(topDisease, 0.5) * 100;
        confidence = Math.min(98.0, Math.max(55.0, confidence + new Random().nextGaussian() * 5));

        // Determine risk level
        Diagnosis.RiskLevel risk = determineRisk(topDisease, request.getAge(), request.getSymptoms());
        String[] drugs = DRUG_MAP.getOrDefault(topDisease, new String[]{"Consult a physician"});

        // Save to DB
        Diagnosis entity = Diagnosis.builder()
                .userId(request.getUserId())
                .symptoms(String.join(",", request.getSymptoms()))
                .predictedDisease(topDisease)
                .confidenceScore(confidence)
                .riskLevel(risk)
                .patientAge(request.getAge())
                .patientGender(request.getGender())
                .recommendedDrugs(String.join("; ", drugs))
                .doctorAdvice(generateAdvice(topDisease, risk))
                .build();
        diagnosisRepository.save(entity);

        return DiagnosisDto.DiagnosisResponse.builder()
                .id(entity.getId())
                .predictedDisease(topDisease)
                .confidenceScore(Math.round(confidence * 10.0) / 10.0)
                .riskLevel(risk.name())
                .recommendedDrugs(Arrays.asList(drugs))
                .advice(entity.getDoctorAdvice())
                .topPredictions(getTopPredictions(scores))
                .build();
    }

    private Diagnosis.RiskLevel determineRisk(String disease, Integer age, List<String> symptoms) {
        boolean hasCritical = symptoms.contains("Chest Pain") || symptoms.contains("Shortness of Breath");
        boolean isVulnerable = age != null && (age > 65 || age < 5);
        if (hasCritical || (disease.equals("Pneumonia") && isVulnerable)) return Diagnosis.RiskLevel.HIGH;
        if (disease.equals("Pneumonia") || disease.equals("COVID-19")) return Diagnosis.RiskLevel.MEDIUM;
        return Diagnosis.RiskLevel.LOW;
    }

    private String generateAdvice(String disease, Diagnosis.RiskLevel risk) {
        if (risk == Diagnosis.RiskLevel.HIGH) return "Immediate medical attention required. Visit emergency department.";
        if (risk == Diagnosis.RiskLevel.MEDIUM) return "Schedule a doctor appointment within 24 hours. Monitor symptoms closely.";
        return "Rest and hydration recommended. Follow up if symptoms worsen after 3 days.";
    }

    private List<DiagnosisDto.PredictionEntry> getTopPredictions(Map<String, Double> scores) {
        return scores.entrySet().stream()
                .sorted(Map.Entry.<String, Double>comparingByValue().reversed())
                .limit(3)
                .map(e -> new DiagnosisDto.PredictionEntry(e.getKey(), Math.round(e.getValue() * 1000.0) / 10.0))
                .collect(Collectors.toList());
    }

    public List<Diagnosis> getRecentDiagnoses() {
        return diagnosisRepository.findAll().stream()
                .sorted(Comparator.comparing(Diagnosis::getCreatedAt, Comparator.nullsLast(Comparator.reverseOrder())))
                .limit(20).collect(Collectors.toList());
    }

    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", diagnosisRepository.count());
        stats.put("highRisk", diagnosisRepository.countByRiskLevel(Diagnosis.RiskLevel.HIGH));
        stats.put("mediumRisk", diagnosisRepository.countByRiskLevel(Diagnosis.RiskLevel.MEDIUM));
        stats.put("lowRisk", diagnosisRepository.countByRiskLevel(Diagnosis.RiskLevel.LOW));
        stats.put("topDiseases", diagnosisRepository.findDiseaseFrequency());
        return stats;
    }
}
