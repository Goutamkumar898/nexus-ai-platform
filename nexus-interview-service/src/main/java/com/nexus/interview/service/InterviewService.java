package com.nexus.interview.service;

import com.nexus.interview.entity.InterviewSession;
import com.nexus.interview.repository.InterviewSessionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class InterviewService {

    private final InterviewSessionRepository sessionRepository;

    private static final List<String> FILLER_WORDS =
        List.of("um", "uh", "like", "you know", "basically", "literally",
                "actually", "sort of", "kind of", "right");

    private static final List<String> POSITIVE_WORDS =
        List.of("achieved", "led", "built", "improved", "increased", "delivered",
                "managed", "created", "solved", "optimized");

    private static final List<String> NEGATIVE_WORDS =
        List.of("failed", "problem", "struggle", "difficult", "confused",
                "couldn't", "didn't", "unsure", "never", "bad");

    public Map<String, Object> analyzeAnswer(String answer, String question, Long userId) {
        String lower = answer.toLowerCase();
        String[] words = lower.split("\\s+");

        // 1. Filler word detection
        List<String> foundFillers = FILLER_WORDS.stream()
                .filter(lower::contains).collect(Collectors.toList());
        int fillerCount = foundFillers.size();

        // 2. Sentiment analysis (keyword-based)
        long positiveHits = Arrays.stream(words).filter(POSITIVE_WORDS::contains).count();
        long negativeHits = Arrays.stream(words).filter(NEGATIVE_WORDS::contains).count();
        double sentimentScore = 50.0 + (positiveHits * 8) - (negativeHits * 6);
        sentimentScore = Math.max(10.0, Math.min(95.0, sentimentScore));

        // 3. Answer quality metrics
        int wordCount = words.length;
        boolean hasExample  = lower.contains("example") || lower.contains("instance") || lower.contains("such as");
        boolean hasStar     = (lower.contains("situation") || lower.contains("task"))
                           && lower.contains("action") && lower.contains("result");
        boolean hasNumbers  = answer.matches(".*\\d+.*");
        boolean sufficient  = wordCount >= 50;

        // 4. Composite score
        double score = sentimentScore * 0.35;
        if (hasExample)  score += 15;
        if (hasStar)     score += 20;
        if (hasNumbers)  score += 10;
        if (sufficient)  score += 10;
        score -= fillerCount * 3;
        score = Math.max(20.0, Math.min(98.0, score + new Random().nextGaussian() * 3));

        // 5. Feedback
        List<String> suggestions = new ArrayList<>();
        if (!sufficient)   suggestions.add("Expand your answer — aim for at least 50 words.");
        if (fillerCount > 2) suggestions.add("Reduce filler words: " + foundFillers);
        if (!hasExample)   suggestions.add("Add a concrete example to illustrate your point.");
        if (!hasStar)      suggestions.add("Try the STAR method: Situation → Task → Action → Result.");
        if (!hasNumbers)   suggestions.add("Include metrics/numbers to quantify your impact.");

        List<String> strengths = new ArrayList<>();
        if (hasExample)  strengths.add("Good use of examples");
        if (hasStar)     strengths.add("Excellent STAR structure");
        if (hasNumbers)  strengths.add("Quantified achievements");
        if (sufficient && fillerCount == 0) strengths.add("Clear and fluent delivery");

        return Map.of(
            "score",          Math.round(score * 10.0) / 10.0,
            "sentiment",      sentimentScore > 65 ? "Positive" : sentimentScore > 40 ? "Neutral" : "Needs Work",
            "sentimentScore", Math.round(sentimentScore),
            "fillerWords",    foundFillers,
            "fillerCount",    fillerCount,
            "wordCount",      wordCount,
            "suggestions",    suggestions,
            "strengths",      strengths,
            "hasStarMethod",  hasStar
        );
    }

    public InterviewSession saveSession(Long userId, String jobTitle, String transcript,
                                        double overallScore, int fillerCount) {
        InterviewSession session = InterviewSession.builder()
                .userId(userId)
                .jobTitle(jobTitle)
                .transcript(transcript)
                .overallScore(overallScore)
                .fillerWordCount(fillerCount)
                .communicationScore(overallScore * 0.9 + new Random().nextDouble() * 10)
                .confidenceScore(overallScore * 0.85 + new Random().nextDouble() * 15)
                .clarityScore(overallScore * 0.92 + new Random().nextDouble() * 8)
                .startedAt(LocalDateTime.now().minusMinutes(30))
                .endedAt(LocalDateTime.now())
                .build();
        return sessionRepository.save(session);
    }

    public List<InterviewSession> getUserSessions(Long userId) {
        return sessionRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public Map<String, Object> getStats(Long userId) {
        Double avg = sessionRepository.findAverageScoreByUser(userId);
        List<InterviewSession> sessions = sessionRepository.findByUserIdOrderByCreatedAtDesc(userId);
        return Map.of(
            "sessionCount", sessions.size(),
            "averageScore", avg != null ? Math.round(avg * 10.0) / 10.0 : 0,
            "bestScore",    sessions.stream().mapToDouble(InterviewSession::getOverallScore).max().orElse(0),
            "improvement",  sessions.size() >= 2
                ? sessions.get(0).getOverallScore() - sessions.get(sessions.size() - 1).getOverallScore()
                : 0
        );
    }
}
