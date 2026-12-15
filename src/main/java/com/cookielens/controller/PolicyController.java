package com.cookielens.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.cookielens.service.PolicyAnalysisService;

@RestController
@RequestMapping("/api/policy")
public class PolicyController {

    private final PolicyAnalysisService policyService;

    public PolicyController(
            PolicyAnalysisService policyService) {

        this.policyService = policyService;
    }

    @GetMapping("/analyze")
    public Map<String, Object> analyze(
            @RequestParam String url) {

        try {

            return policyService.analyze(url);

        } catch (IllegalArgumentException e) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    e.getMessage());
        }
    }
}