package com.plutonjoyeria.api.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.util.LinkedHashSet;
import java.util.Set;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    private final PlutonProperties properties;

    public WebConfig(PlutonProperties properties) {
        this.properties = properties;
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        Set<String> patterns = new LinkedHashSet<>();
        patterns.add("https://*.vercel.app");
        patterns.add("http://localhost:*");
        patterns.add("http://127.0.0.1:*");

        if (properties.cors() != null && properties.cors().allowedOrigins() != null) {
            for (String raw : properties.cors().allowedOrigins()) {
                if (raw == null || raw.isBlank()) continue;
                String clean = raw.trim().replaceAll("/+$", "");
                if (!clean.isEmpty()) {
                    patterns.add(clean);
                }
            }
        }

        registry.addMapping("/**")
                .allowedOriginPatterns(patterns.toArray(String[]::new))
                .allowedMethods("GET", "POST", "OPTIONS")
                .allowedHeaders("*")
                .maxAge(3600);
    }

    @Bean
    public RestClient googlePlacesRestClient() {
        return RestClient.builder()
                .baseUrl("https://maps.googleapis.com/maps/api/place")
                .build();
    }
}
