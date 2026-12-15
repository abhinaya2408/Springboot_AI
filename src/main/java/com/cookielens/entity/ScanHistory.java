package com.cookielens.entity;

import java.time.LocalDateTime;
import jakarta.persistence.*;

@Entity
@Table(
    name = "scan_history",
    uniqueConstraints = @UniqueConstraint(
        name = "uk_website_url",
        columnNames = "website_url"
    )
)
public class ScanHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "website_url", nullable = false)
    private String websiteUrl;

    private int totalCookies;

    private int lowRiskCookies;

    private int mediumRiskCookies;

    private int highRiskCookies;

    private LocalDateTime scannedAt;

    public ScanHistory() {
    }

    public ScanHistory(String websiteUrl,
            int totalCookies,
            int lowRiskCookies,
            int mediumRiskCookies,
            int highRiskCookies) {

        this.websiteUrl = websiteUrl;

        updateScan(
            totalCookies,
            lowRiskCookies,
            mediumRiskCookies,
            highRiskCookies
        );
    }

    // Update existing scan details

    public void updateScan(
            int totalCookies,
            int lowRiskCookies,
            int mediumRiskCookies,
            int highRiskCookies) {

        this.totalCookies = totalCookies;

        this.lowRiskCookies = lowRiskCookies;

        this.mediumRiskCookies = mediumRiskCookies;

        this.highRiskCookies = highRiskCookies;

        this.scannedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public String getWebsiteUrl() {
        return websiteUrl;
    }

    public int getTotalCookies() {
        return totalCookies;
    }

    public int getLowRiskCookies() {
        return lowRiskCookies;
    }

    public int getMediumRiskCookies() {
        return mediumRiskCookies;
    }

    public int getHighRiskCookies() {
        return highRiskCookies;
    }

    public LocalDateTime getScannedAt() {
        return scannedAt;
    }
}