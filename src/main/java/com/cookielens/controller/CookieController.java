package com.cookielens.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.cookielens.dto.CookieDetails;
import com.cookielens.service.CookieService;

@RestController
@RequestMapping("/api")
public class CookieController {

    private final CookieService cookieService;

    public CookieController(CookieService cookieService) {
        this.cookieService = cookieService;
    }

    @GetMapping("/hello")
    public String hello() {
        return "Welcome to CookieLens!";
    }

    @GetMapping("/scan")
    public List<CookieDetails> scan(@RequestParam String url) {

        try {
            return cookieService.scanCookies(url);
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, e.getMessage());
        }
    }
}