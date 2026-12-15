package com.cookielens.service;

import java.net.URI;
import java.util.Locale;
import org.springframework.stereotype.Service;

@Service
public class CookiePartyService {

    public String identify(String url, String domain) {

        String host = URI.create(url).getHost()
                .toLowerCase(Locale.ROOT);

        String cookieDomain = domain
                .toLowerCase(Locale.ROOT);

        if (cookieDomain.startsWith(".")) {
            cookieDomain = cookieDomain.substring(1);
        }

        if (host.equals(cookieDomain)
                || host.endsWith("." + cookieDomain)) {

            return "First-party";
        }

        return "Third-party";
    }
}