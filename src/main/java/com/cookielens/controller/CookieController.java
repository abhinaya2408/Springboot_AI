package com.cookielens.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;

@RestController
public class CookieController {

    @GetMapping("/api/hello")
    public String hello() {
        return "Welcome to CookieLens!";
    }
}