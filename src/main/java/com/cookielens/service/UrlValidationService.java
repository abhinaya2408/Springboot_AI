package com.cookielens.service;

import java.net.URI;
import java.net.InetAddress;

import org.springframework.stereotype.Service;

@Service
public class UrlValidationService {

    public void validate(String url) {

        try {
            URI uri = new URI(url);

            String scheme = uri.getScheme();
            String host = uri.getHost();

            if (host == null || scheme == null
                    || uri.getUserInfo() != null) {
                throw new IllegalArgumentException(
                        "Invalid website URL");
            }

            if (!scheme.equalsIgnoreCase("http")
                    && !scheme.equalsIgnoreCase("https")) {
                throw new IllegalArgumentException(
                        "Only HTTP and HTTPS are allowed");
            }

            for (InetAddress address :
                    InetAddress.getAllByName(host)) {

                if (address.isLoopbackAddress()
                        || address.isSiteLocalAddress()
                        || address.isAnyLocalAddress()
                        || address.isLinkLocalAddress()
                        || address.isMulticastAddress()) {

                    throw new IllegalArgumentException(
                            "Private network URLs are not allowed");
                }
            }

        } catch (IllegalArgumentException e) {
            throw e;

        } catch (Exception e) {
            throw new IllegalArgumentException(
                    "Invalid or unreachable website");
        }
    }
}