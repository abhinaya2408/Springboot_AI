package com.cookielens.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import com.cookielens.service.PolicyAnalysisService;
import com.cookielens.service.PolicyDiscoveryService;

@RestController
@RequestMapping("/api/policy")
public class PolicyController {

    private final PolicyAnalysisService analysisService;

    private final PolicyDiscoveryService discoveryService;

    public PolicyController(
            PolicyAnalysisService analysisService,
            PolicyDiscoveryService discoveryService) {

        this.analysisService = analysisService;
        this.discoveryService = discoveryService;
    }

    // Analyze privacy policy

    @GetMapping("/analyze")
    public Map<String, Object> analyzePolicy(
            @RequestParam String url) {

        try {

            return analysisService.analyzePolicy(url);

        } catch (IllegalArgumentException e) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    e.getMessage()
            );
        }
    }

    // Automatically detect privacy policy URL

    @GetMapping("/discover")
    public Map<String, String> discoverPolicy(
            @RequestParam String url) {

        try {

            String policyUrl =
                    discoveryService.discoverPolicy(url);

            return Map.of("policyUrl", policyUrl);

        } catch (IllegalArgumentException e) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    e.getMessage()
            );
        }
    }
}