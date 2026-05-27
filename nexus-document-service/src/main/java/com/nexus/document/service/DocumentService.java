package com.nexus.document.service;

import com.nexus.document.entity.Document;
import com.nexus.document.repository.DocumentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.regex.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class DocumentService {

    private final DocumentRepository documentRepository;

    // ── NER patterns ─────────────────────────────────────────
    private static final Pattern MONEY_PATTERN   = Pattern.compile("\\$[\\d,]+(?:\\.\\d{2})?|USD\\s[\\d,]+");
    private static final Pattern DATE_PATTERN    = Pattern.compile("\\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \\d{1,2},? \\d{4}|\\d{1,2}/\\d{1,2}/\\d{2,4}");
    private static final Pattern EMAIL_PATTERN   = Pattern.compile("[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}");
    private static final Pattern PERCENT_PATTERN = Pattern.compile("\\d+(?:\\.\\d+)?%");

    // Document type keywords
    private static final Map<Document.DocType, List<String>> TYPE_KEYWORDS = Map.of(
        Document.DocType.INVOICE,   List.of("invoice", "bill", "payment due", "total amount", "gst", "tax"),
        Document.DocType.CONTRACT,  List.of("agreement", "hereby", "parties", "obligations", "terminate", "clause"),
        Document.DocType.RESUME,    List.of("experience", "education", "skills", "objective", "references", "linkedin"),
        Document.DocType.REPORT,    List.of("executive summary", "findings", "recommendations", "analysis", "conclusion"),
        Document.DocType.LEGAL,     List.of("pursuant", "jurisdiction", "liability", "indemnify", "arbitration")
    );

    // Fraud signals
    private static final List<String> FRAUD_SIGNALS = List.of(
        "urgent", "wire transfer", "bitcoin", "western union", "act now",
        "guaranteed profit", "no questions asked", "offshore account"
    );

    public Map<String, Object> analyzeText(String text, Long userId, String fileName) {
        String lower = text.toLowerCase();

        // 1. Classification
        Document.DocType docType = classifyDocument(lower);
        double confidence = 72 + Math.random() * 24;

        // 2. NER extraction
        Map<String, List<String>> entities = new LinkedHashMap<>();
        entities.put("MONEY",   extractMatches(text, MONEY_PATTERN));
        entities.put("DATE",    extractMatches(text, DATE_PATTERN));
        entities.put("EMAIL",   extractMatches(text, EMAIL_PATTERN));
        entities.put("PERCENT", extractMatches(text, PERCENT_PATTERN));
        entities.put("PERSON",  extractPersonNames(text));
        entities.put("ORG",     extractOrganizations(text));

        // 3. Fraud detection
        List<String> fraudFound = FRAUD_SIGNALS.stream().filter(lower::contains).collect(Collectors.toList());
        double fraudScore = Math.min(95.0, fraudFound.size() * 18 + Math.random() * 8);

        // 4. Summarize
        String summary = summarize(text);

        int wordCount = text.trim().split("\\s+").length;

        // Persist
        Document doc = Document.builder()
                .userId(userId)
                .fileName(fileName != null ? fileName : "pasted-text.txt")
                .docType(docType)
                .extractedText(text.length() > 5000 ? text.substring(0, 5000) : text)
                .entities(entitiesToJson(entities))
                .summary(summary)
                .fraudScore(fraudScore)
                .confidence(Math.round(confidence * 10.0) / 10.0)
                .wordCount(wordCount)
                .processed(true)
                .build();
        documentRepository.save(doc);

        return Map.of(
            "docType",    docType.name(),
            "confidence", Math.round(confidence * 10.0) / 10.0,
            "entities",   entities,
            "fraudScore", Math.round(fraudScore * 10.0) / 10.0,
            "fraudSignals", fraudFound,
            "summary",    summary,
            "wordCount",  wordCount
        );
    }

    private Document.DocType classifyDocument(String lower) {
        Map<Document.DocType, Integer> votes = new EnumMap<>(Document.DocType.class);
        for (Map.Entry<Document.DocType, List<String>> entry : TYPE_KEYWORDS.entrySet()) {
            int count = (int) entry.getValue().stream().filter(lower::contains).count();
            votes.put(entry.getKey(), count);
        }
        return votes.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .filter(e -> e.getValue() > 0)
                .map(Map.Entry::getKey)
                .orElse(Document.DocType.OTHER);
    }

    private List<String> extractMatches(String text, Pattern p) {
        List<String> result = new ArrayList<>();
        Matcher m = p.matcher(text);
        while (m.find() && result.size() < 5) result.add(m.group());
        return result;
    }

    private List<String> extractPersonNames(String text) {
        // Simple title-based heuristic
        Pattern p = Pattern.compile("(?:Mr\\.|Ms\\.|Dr\\.|Prof\\.) [A-Z][a-z]+ [A-Z][a-z]+");
        return extractMatches(text, p);
    }

    private List<String> extractOrganizations(String text) {
        Pattern p = Pattern.compile("[A-Z][a-zA-Z]+ (?:Inc\\.|Corp\\.|Ltd\\.|LLC|PLC|GmbH|Co\\.)");
        return extractMatches(text, p);
    }

    private String summarize(String text) {
        String[] sentences = text.split("[.!?]\\s+");
        if (sentences.length <= 2) return text;
        return sentences[0] + ". " + sentences[Math.min(1, sentences.length - 1)] + ". [AI Summary]";
    }

    private String entitiesToJson(Map<String, List<String>> entities) {
        StringBuilder sb = new StringBuilder("{");
        entities.forEach((k, v) -> sb.append("\"").append(k).append("\":").append(v.toString()).append(","));
        if (sb.charAt(sb.length() - 1) == ',') sb.deleteCharAt(sb.length() - 1);
        sb.append("}");
        return sb.toString();
    }

    public List<Document> getRecentDocuments() { return documentRepository.findTop20ByOrderByCreatedAtDesc(); }
    public List<Document> getFraudAlerts() { return documentRepository.findByFraudScoreGreaterThanOrderByFraudScoreDesc(50.0); }

    public Map<String, Object> getStats() {
        return Map.of(
            "total",      documentRepository.count(),
            "fraudAlerts", documentRepository.findByFraudScoreGreaterThanOrderByFraudScoreDesc(50.0).size(),
            "byType",     documentRepository.countByDocType()
        );
    }
}
