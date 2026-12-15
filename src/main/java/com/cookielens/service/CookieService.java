package com.cookielens.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.cookielens.dto.CookieDetails;
import com.microsoft.playwright.*;
import com.microsoft.playwright.options.Cookie;

@Service
public class CookieService {

    public List<CookieDetails> scanCookies(String url) {

        if (!url.equals("https://www.google.com")
                && !url.equals("https://example.com")) {
            throw new IllegalArgumentException(
                "Unsupported test website");
        }

        List<CookieDetails> result = new ArrayList<>();

        try (Playwright playwright = Playwright.create()) {

            Browser browser = playwright.chromium().launch();

            BrowserContext context = browser.newContext();

            Page page = context.newPage();

            page.navigate(url);

            page.waitForTimeout(2000);

            List<Cookie> cookies = context.cookies();

            for (Cookie cookie : cookies) {

                result.add(new CookieDetails(
                    cookie.name,
                    cookie.domain,
                    cookie.path,
                    cookie.expires,
                    cookie.secure,
                    cookie.httpOnly,
                    String.valueOf(cookie.sameSite)
                ));
            }

            context.close();
            browser.close();
        }

        return result;
    }
}