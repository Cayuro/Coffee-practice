package com.plutonjoyeria.api.service;

import com.plutonjoyeria.api.client.GooglePlacesClient;
import com.plutonjoyeria.api.config.PlutonProperties;
import com.plutonjoyeria.api.dto.ReviewsResponse;
import com.plutonjoyeria.api.model.Review;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;

@Service
public class GoogleReviewServiceImpl implements ReviewService {

    private static final List<Review> FALLBACK_REVIEWS = List.of(
            new Review("rev-1", "Gabriel Gómez Amaya", "GG", "Enero 2026", 5,
                    "Excelente atención y acabados impecables. Se nota la calidad del oro 18K y el cuidado en cada detalle de la entrega."),
            new Review("rev-2", "Sergio Buitrago Álvarez", "SB", "Enero 2026", 5,
                    "Muy buena asesoría desde el primer mensaje. Cumplieron exactamente con el diseño que pedí y el brillo de la pieza superó mis expectativas."),
            new Review("rev-3", "Nathaly Giraldo", "NG", "Diciembre 2025", 5,
                    "Total confianza. Compré una joya personalizada y me acompañaron en todo el proceso. Recomendados al 100% en Medellín."),
            new Review("rev-4", "David López Gómez", "DL", "Enero 2026", 5,
                    "Servicio súper transparente, piezas con certificación real y excelente atención en el local. Volvería a comprar sin dudarlo.")
    );

    private final GooglePlacesClient googlePlacesClient;
    private final PlutonProperties.Google googleConfig;

    public GoogleReviewServiceImpl(GooglePlacesClient googlePlacesClient, PlutonProperties properties) {
        this.googlePlacesClient = googlePlacesClient;
        this.googleConfig = properties.google();
    }

    @Override
    public ReviewsResponse getReviews() {
        String placeId = googleConfig.placeId();
        String reviewsUrl = "https://search.google.com/local/reviews?placeid=" + placeId;
        String writeUrl = "https://search.google.com/local/writereview?placeid=" + placeId;

        return googlePlacesClient.fetchPlaceReviews()
                .filter(res -> res.reviews() != null && !res.reviews().isEmpty())
                .map(res -> {
                    AtomicInteger idx = new AtomicInteger(1);
                    List<Review> mapped = res.reviews().stream()
                            .limit(6)
                            .map(raw -> new Review(
                                    "google-" + idx.getAndIncrement(),
                                    raw.authorName(),
                                    extractInitials(raw.authorName()),
                                    raw.relativeTimeDescription(),
                                    raw.rating() != null ? raw.rating() : 5,
                                    raw.text()
                            ))
                            .toList();

                    return new ReviewsResponse(
                            "google-places-api",
                            res.rating() != null ? res.rating() : 5.0,
                            res.userRatingsTotal() != null ? res.userRatingsTotal() : mapped.size(),
                            reviewsUrl,
                            writeUrl,
                            mapped
                    );
                })
                .orElseGet(() -> new ReviewsResponse(
                        "fallback",
                        5.0,
                        FALLBACK_REVIEWS.size(),
                        reviewsUrl,
                        writeUrl,
                        FALLBACK_REVIEWS
                ));
    }

    private String extractInitials(String fullName) {
        if (fullName == null || fullName.isBlank()) return "PJ";
        return Arrays.stream(fullName.trim().split("\\s+"))
                .limit(2)
                .map(part -> part.substring(0, 1).toUpperCase())
                .collect(Collectors.joining());
    }
}
