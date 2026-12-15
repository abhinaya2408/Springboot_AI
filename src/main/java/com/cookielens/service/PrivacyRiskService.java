package com.cookielens.service;

import java.time.Instant;
import org.springframework.stereotype.Service;

@Service
public class PrivacyRiskService {

    public int calculateRisk(
            String category,
            String party,
            boolean secure,
            boolean httpOnly,
            String sameSite,
            double expires) {

        int score = 0;

        switch (category) {
            case "Essential":
                break;

            case "Functional":
                score += 10;
                break;

            case "Analytics":
                score += 25;
                break;

            case "Advertising":
                score += 40;
                break;

            default:
                score += 20;
        }

        if (party.equals("Third-party")) {
            score += 25;
        }

        if (!secure) {
            score += 15;
        }

        if (!httpOnly) {
            score += 10;
        }

        if ("NONE".equalsIgnoreCase(sameSite)) {
            score += 10;
        }

        long currentTime =
                Instant.now().getEpochSecond();

        double remainingDays =
                (expires - currentTime) / 86400;

        if (remainingDays > 365) {
            score += 15;
        }

        return Math.min(score, 100);
    }

    public String getRiskLevel(int score) {

        if (score < 30) {
            return "Low";
        }

        if (score < 60) {
            return "Medium";
        }

        return "High";
    }
}