package com.cookielens.service;

import org.springframework.stereotype.Service;

@Service
public class RecommendationService {

    public String recommend(String category, int riskScore) {

        if (category.equals("Essential")) {
            return "Accept";
        }

        if (riskScore >= 60) {
            return "Reject";
        }

        switch (category) {

            case "Functional":
                return "Customize";

            case "Analytics":
                return "Reject";

            case "Advertising":
                return "Reject";

            default:
                return "Customize";
        }
    }

    public String getReason(String category, int riskScore) {

        if (category.equals("Essential")) {

            if (riskScore >= 60) {
                return "Likely required, but review security concerns.";
            }

            return "Likely required for basic website functionality.";
        }

        if (riskScore >= 60) {
            return "This cookie has a high potential privacy risk.";
        }

        switch (category) {

            case "Functional":
                return "Accept only if you need personalization.";

            case "Analytics":
                return "May collect browsing and usage information.";

            case "Advertising":
                return "May support advertising and user tracking.";

            default:
                return "Cookie purpose is uncertain. Review before accepting.";
        }
    }
}