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

    public CookieService(
            CookieClassifier classifier,
            CookiePartyService partyService,
            UrlValidationService validationService) {

        this.classifier = classifier;
        this.partyService = partyService;
        this.validationService = validationService;
    }

    public List<CookieDetails> scanCookies(String url) {

        validationService.validate(url);

        List<CookieDetails> result = new ArrayList<>();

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

            List<Cookie> cookies = context.cookies();

            for (Cookie cookie : cookies) {

                String category =
                        classifier.classify(cookie.name);

                String party =
                        partyService.identify(
                                page.url(), cookie.domain);

                result.add(new CookieDetails(
                        cookie.name,
                        cookie.domain,
                        cookie.path,
                        cookie.expires,
                        cookie.secure,
                        cookie.httpOnly,
                        String.valueOf(cookie.sameSite),
                        category,
                        party
                ));
            }

            context.close();
            browser.close();

        } catch (PlaywrightException e) {

            throw new IllegalArgumentException(
                    "Unable to scan the website");
        }

        return result;
    }
}