package com.cookielens.service;

import org.springframework.stereotype.Service;
import com.microsoft.playwright.*;

@Service
public class PolicyExtractionService {

    private final UrlValidationService validationService;

    public PolicyExtractionService(
            UrlValidationService validationService) {

        this.validationService = validationService;
    }

    public String extractPolicy(String url) {

        validationService.validate(url);

        try (Playwright playwright = Playwright.create()) {

            Browser browser = playwright.chromium().launch();

            BrowserContext context = browser.newContext(
                new Browser.NewContextOptions()
                    .setServiceWorkers(
                        com.microsoft.playwright.options
                            .ServiceWorkerPolicy.BLOCK)
            );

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

            page.waitForTimeout(3000);

            validationService.validate(page.url());

            String text = page.locator("body").innerText();

            context.close();
            browser.close();

            if (text.isBlank()) {
                throw new IllegalArgumentException(
                    "Privacy policy text not found");
            }

            System.out.println(
                "Policy characters extracted: " + text.length());

            return text;

        } catch (Exception e) {

            System.err.println(
                "Policy extraction error: " + e.getMessage());

            throw new IllegalArgumentException(
                "Unable to extract privacy policy");
        }
    }
}