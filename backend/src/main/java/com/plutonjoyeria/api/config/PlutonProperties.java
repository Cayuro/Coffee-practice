package com.plutonjoyeria.api.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.List;

@ConfigurationProperties(prefix = "pluton")
public record PlutonProperties(
        Cors cors,
        String whatsappNumber,
        Auth auth,
        Google google
) {
    public record Cors(List<String> allowedOrigins) {}

    public record Auth(Integer sessionTtlMinutes) {}

    public record Google(String placeId, String apiKey, String clientId, String language) {}
}
