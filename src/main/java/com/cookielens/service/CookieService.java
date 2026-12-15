package com.cookielens.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.cookielens.dto.CookieDetails;
import com.microsoft.playwright.*;
import com.microsoft.playwright.options.Cookie;

@Service
public class CookieService {

    private final CookieClassifier classifier;
    private final CookiePartyService partyService;
    private final UrlValidationService validationService;
    private final GroqService groqService;
    private final PrivacyRiskService riskService;
    private final RecommendationService recommendationService;

    public CookieService(
            CookieClassifier classifier,
            CookiePartyService partyService,
            UrlValidationService validationService,
            GroqService groqService,
            PrivacyRiskService riskService,
            RecommendationService recommendationService) {

        this.classifier = classifier;
        this.partyService = partyService;
        this.validationService = validationService;
        this.groqService = groqService;
        this.riskService = riskService;
        this.recommendationService = recommendationService;
    }

    public List<CookieDetails> scanCookies(String url) {

        validationService.validate(url);

        List<CookieDetails> result = new ArrayList<>();

        List<Cookie> cookies;
        String finalUrl;

        try (Playwright playwright = Playwright.create()) {

            Browser browser = playwright.chromium().launch();

            BrowserContext context = browser.newContext();

            context.route("**/*", route -> {
                try {
                    validationService.validate(
                            route.request().url());
                    route.resume();
                } catch (IllegalArgumentException e) {
                    route.abort();
                }
            });

            Page page = context.newPage();

            page.navigate(url);
            page.waitForTimeout(2000);

            cookies = context.cookies();
            finalUrl = page.url();

            context.close();
            browser.close();

        } catch (PlaywrightException e) {

            throw new IllegalArgumentException(
                    "Unable to scan the website");
        }

        for (Cookie cookie : cookies) {

            String category =
                    classifier.classify(cookie.name);

            String party =
                    partyService.identify(
                            finalUrl, cookie.domain);

            String explanation =
                    groqService.explainCookie(
                            cookie.name,
                            cookie.domain,
                            category,
                            party);

            int riskScore =
                    riskService.calculateRisk(
                            category,
                            party,
                            cookie.secure,
                            cookie.httpOnly,
                            String.valueOf(cookie.sameSite),
                            cookie.expires);

            String riskLevel =
                    riskService.getRiskLevel(riskScore);

            String recommendation =
                    recommendationService.recommend(
                            category, riskScore);

            String reason =
                    recommendationService.getReason(
                            category, riskScore);

            result.add(new CookieDetails(
                    cookie.name,
                    cookie.domain,
                    cookie.path,
                    cookie.expires,
                    cookie.secure,
                    cookie.httpOnly,
                    String.valueOf(cookie.sameSite),
                    category,
                    party,
                    explanation,
                    riskScore,
                    riskLevel,
                    recommendation,
                    reason
            ));
        }

        return result;
    }
}