package com.cookielens.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.cookielens.dto.CookieDetails;
import com.cookielens.entity.ScanHistory;
import com.cookielens.service.CookieService;
import com.cookielens.service.ScanHistoryService;

@RestController
@RequestMapping("/api")
public class CookieController {

    private final CookieService cookieService;
    private final ScanHistoryService historyService;

    public CookieController(
            CookieService cookieService,
            ScanHistoryService historyService) {

        this.cookieService = cookieService;
        this.historyService = historyService;
    }

    @GetMapping("/hello")
    public String hello() {

        return "Welcome to CookieLens!";
    }

    @GetMapping("/scan")
    public List<CookieDetails> scan(
            @RequestParam String url) {

        try {

            List<CookieDetails> cookies =
                    cookieService.scanCookies(url);

            // Store only the website origin, not sensitive URL parameters
            java.net.URI uri = java.net.URI.create(url);

            String website = uri.getScheme()
                    + "://" + uri.getHost();

            if (uri.getPort() != -1) {
                website += ":" + uri.getPort();
            }

            historyService.saveHistory(website, cookies);

            return cookies;

        } catch (IllegalArgumentException e) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    e.getMessage());
        }
    }

    @GetMapping("/history")
    public List<ScanHistory> getHistory() {

        return historyService.getHistory();
    }

    @DeleteMapping("/history/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteHistory(@PathVariable Long id) {

        historyService.deleteHistory(id);
    }
}