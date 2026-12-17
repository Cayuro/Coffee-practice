package com.plutonjoyeria.api.client;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.plutonjoyeria.api.config.PlutonProperties;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Optional;

@Component
public class GooglePlacesClient {

    private final RestClient restClient;
    private final PlutonProperties.Google googleConfig;

    public GooglePlacesClient(RestClient googlePlacesRestClient, PlutonProperties properties) {
        this.restClient = googlePlacesRestClient;
        this.googleConfig = properties.google();
    }

    public Optional<GooglePlaceResult> fetchPlaceReviews() {
        if (googleConfig == null || googleConfig.apiKey() == null || googleConfig.apiKey().isBlank()) {
            return Optional.empty();
        }

        try {
            GooglePlaceApiResponse response = restClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/details/json")
                            .queryParam("place_id", googleConfig.placeId())
                            .queryParam("fields", "rating,user_ratings_total,reviews")
                            .queryParam("language", googleConfig.language())
                            .queryParam("key", googleConfig.apiKey())
                            .build())
                    .retrieve()
                    .body(GooglePlaceApiResponse.class);

            if (response != null && "OK".equalsIgnoreCase(response.status()) && response.result() != null) {
                return Optional.of(response.result());
            }
            return Optional.empty();
        } catch (Exception ex) {
            return Optional.empty();
        }
    }

    public record GooglePlaceApiResponse(String status, GooglePlaceResult result) {}

    public record GooglePlaceResult(
            Double rating,
            @JsonProperty("user_ratings_total") Integer userRatingsTotal,
            List<GoogleRawReview> reviews
    ) {}

    public record GoogleRawReview(
            @JsonProperty("author_name") String authorName,
            @JsonProperty("relative_time_description") String relativeTimeDescription,
            Integer rating,
            String text
    ) {}
}
