package com.cookielens.service;

import java.util.List;
import org.springframework.stereotype.Service;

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

    public void saveHistory(String url,
            List<CookieDetails> cookies) {

        int low = 0;
        int medium = 0;
        int high = 0;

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

        ScanHistory history = new ScanHistory(
                url,
                cookies.size(),
                low,
                medium,
                high
        );

        repository.save(history);
    }

    public List<ScanHistory> getHistory() {

        return repository.findAll();
    }

    public void deleteHistory(Long id) {

        repository.deleteById(id);
    }
}