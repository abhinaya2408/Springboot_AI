package com.cookielens.service;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

@Service
public class PolicyAnalysisService {

    private final PolicyExtractionService extractionService;
    private final PolicyRetrievalService retrievalService;
    private final GroqService groqService;

    public PolicyAnalysisService(
            PolicyExtractionService extractionService,
            PolicyRetrievalService retrievalService,
            GroqService groqService) {

        this.extractionService = extractionService;
        this.retrievalService = retrievalService;
        this.groqService = groqService;
    }

    public Map<String, Object> analyze(String url) {

        String policyText =
                extractionService.extractPolicy(url);

        List<String> chunks =
                retrievalService.retrieveRelevantChunks(
                        policyText);

        if (chunks.isEmpty()) {

            throw new IllegalArgumentException(
                "No relevant privacy information found");
        }

        StringBuilder context = new StringBuilder();

        for (int i = 0; i < chunks.size(); i++) {

            context.append("Excerpt ")
                   .append(i + 1)
                   .append(":\n")
                   .append(chunks.get(i))
                   .append("\n\n");
        }

        String analysis =
                groqService.analyzePolicy(
                        context.toString());

        return Map.of(
            "policyUrl", url,
            "totalCharacters", policyText.length(),
            "retrievedChunks", chunks.size(),
            "analysis", analysis,
            "evidence", chunks
        );
    }
}