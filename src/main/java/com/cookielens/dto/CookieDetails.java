package com.cookielens.dto;

public record CookieDetails(
    String name,
    String domain,
    String path,
    double expires,
    boolean secure,
    boolean httpOnly,
    String sameSite,
    String category,
    String party,
    String aiExplanation,
    int riskScore,
    String riskLevel,
    String recommendation,
    String recommendationReason
) {}