package com.cookielens.service;

import java.util.Locale;
import org.springframework.stereotype.Service;

@Service
public class CookieClassifier {

    public String classify(String name) {

        name = name.toLowerCase(Locale.ROOT);

        if (name.equals("aec")
                || name.equals("jsessionid")
                || name.equals("phpsessid")
                || name.equals("sessionid")
                || name.equals("csrftoken")) {

            return "Essential";
        }

        if (name.equals("_ga")
                || name.startsWith("_ga_")
                || name.equals("_gid")
                || name.equals("_gat")) {

            return "Analytics";
        }

        if (name.equals("nid")
                || name.equals("_fbp")
                || name.equals("_gcl_au")
                || name.equals("ide")) {

            return "Advertising";
        }

        if (name.equals("language")
                || name.equals("theme")
                || name.equals("preferences")) {

            return "Functional";
        }

        return "Unknown";
    }
}