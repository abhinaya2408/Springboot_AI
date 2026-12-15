package com.cookielens.service;

import org.springframework.stereotype.Service;
import com.microsoft.playwright.*;
import com.microsoft.playwright.options.ServiceWorkerPolicy;

@Service
public class PolicyDiscoveryService {

    private final UrlValidationService validationService;

    public PolicyDiscoveryService(
            UrlValidationService validationService) {

        this.validationService = validationService;
    }

    public String discoverPolicy(String url) {

        validationService.validate(url);

        try (Playwright playwright = Playwright.create()) {

            Browser browser = playwright.chromium().launch();

            BrowserContext context = browser.newContext(
                new Browser.NewContextOptions()
                    .setServiceWorkers(ServiceWorkerPolicy.BLOCK)
            );

            context.route("**/*", route -> {

                try {
                    validationService.validate(
                        route.request().url()
                    );

                    route.resume();

                } catch (IllegalArgumentException e) {
                    route.abort();
                }
            });

            Page page = context.newPage();

            page.navigate(url);

            page.waitForTimeout(2000);

            validationService.validate(page.url());

            Locator links = page.locator("a[href]");

            String bestUrl = null;

            int bestScore = 0;

            for (int i = 0; i < links.count(); i++) {

                Locator link = links.nth(i);

                String text = link.innerText().toLowerCase();

                String href = (String) link.evaluate(
                    "element => element.href"
                );

                if (href == null) {
                    continue;
                }

                String lowerHref = href.toLowerCase();

                int score = 0;

                if (text.contains("privacy policy")) {
                    score += 10;
                }

                if (text.contains("privacy statement")) {
                    score += 10;
                }

                if (text.contains("privacy notice")) {
                    score += 10;
                }

                if (text.trim().equals("privacy")) {
                    score += 8;
                }

                if (lowerHref.contains("privacy")) {
                    score += 5;
                }

                if (score > bestScore) {

                    try {

                        validationService.validate(href);

                        bestScore = score;
                        bestUrl = href;

                    } catch (IllegalArgumentException e) {
                        // Ignore invalid links
                    }
                }
            }

            context.close();
            browser.close();

            if (bestUrl != null) {
                return bestUrl;
            }

        } catch (Exception e) {

            throw new IllegalArgumentException(
                "Unable to discover privacy policy"
            );
        }

        throw new IllegalArgumentException(
            "Privacy policy link not found"
        );
    }
}