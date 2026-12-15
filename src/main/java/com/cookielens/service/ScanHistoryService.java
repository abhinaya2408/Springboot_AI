package com.cookielens.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cookielens.dto.CookieDetails;
import com.cookielens.entity.ScanHistory;
import com.cookielens.repository.ScanHistoryRepository;

@Service
public class ScanHistoryService {

    private final ScanHistoryRepository repository;

    public ScanHistoryService(
            ScanHistoryRepository repository) {

        this.repository = repository;
    }

    @Transactional
    public void saveHistory(String url,
            List<CookieDetails> cookies) {

        int low = 0;
        int medium = 0;
        int high = 0;

        // Count cookie risk levels

        for (CookieDetails cookie : cookies) {

            switch (cookie.riskLevel()) {

                case "Low":
                    low++;
                    break;

                case "Medium":
                    medium++;
                    break;

                case "High":
                    high++;
                    break;
            }
        }

        // Check whether website already exists

        Optional<ScanHistory> existingHistory =
                repository.findByWebsiteUrl(url);

        ScanHistory history;

        if (existingHistory.isPresent()) {

            // Website already exists

            history = existingHistory.get();

            // Update existing record

            history.updateScan(
                    cookies.size(),
                    low,
                    medium,
                    high
            );

        } else {

            // Website does not exist

            history = new ScanHistory(
                    url,
                    cookies.size(),
                    low,
                    medium,
                    high
            );
        }

        // Insert or update the record

        repository.save(history);
    }

    public List<ScanHistory> getHistory() {

        return repository.findAll();
    }

    public void deleteHistory(Long id) {

        repository.deleteById(id);
    }
}