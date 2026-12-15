package com.cookielens.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.cookielens.entity.ScanHistory;

public interface ScanHistoryRepository
        extends JpaRepository<ScanHistory, Long> {

}