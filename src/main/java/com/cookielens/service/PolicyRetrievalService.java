package com.cookielens.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

import org.springframework.stereotype.Service;

@Service
public class PolicyRetrievalService {

    private final List<String> keywords = List.of(
        "cookie",
        "tracking",
        "advertising",
        "personal data",
        "personal information",
        "third party",
        "third-party",
        "collect",
        "share",
        "consent",
        "retention",
        "delete",
        "privacy"
    );

    public List<String> createChunks(String text) {

        List<String> chunks = new ArrayList<>();

        int chunkSize = 1000;
        int overlap = 150;

        for (int i = 0; i < text.length();
                i += chunkSize - overlap) {

            int end = Math.min(
                    i + chunkSize, text.length());

            chunks.add(text.substring(i, end));

            if (end == text.length()) {
                break;
            }
        }

        return chunks;
    }

    public int calculateRelevance(String chunk) {

        int score = 0;

        String lower =
                chunk.toLowerCase(Locale.ROOT);

        for (String keyword : keywords) {

            if (lower.contains(keyword)) {
                score++;
            }
        }

        return score;
    }

    public List<String> retrieveRelevantChunks(
            String text) {

        List<String> chunks = createChunks(text);

        return chunks.stream()
                .filter(c -> calculateRelevance(c) > 0)
                .sorted((a, b) -> Integer.compare(
                        calculateRelevance(b),
                        calculateRelevance(a)))
                .limit(6)
                .toList();
    }
}