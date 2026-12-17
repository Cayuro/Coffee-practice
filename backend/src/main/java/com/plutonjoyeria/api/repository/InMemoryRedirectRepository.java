package com.plutonjoyeria.api.repository;

import com.plutonjoyeria.api.config.PlutonProperties;
import org.springframework.stereotype.Repository;

import java.util.Map;
import java.util.Optional;

@Repository
public class InMemoryRedirectRepository implements RedirectRepository {

    private final Map<String, String> redirects;

    public InMemoryRedirectRepository(PlutonProperties properties) {
        String placeId = properties.google().placeId();
        String wa = properties.whatsappNumber();

        this.redirects = Map.of(
                "whatsapp", "https://wa.me/" + wa,
                "instagram", "https://www.instagram.com/joyeriapluton",
                "tiktok", "https://www.tiktok.com/@joyeriapluton",
                "google-reviews", "https://search.google.com/local/reviews?placeid=" + placeId,
                "write-review", "https://search.google.com/local/writereview?placeid=" + placeId,
                "maps", "https://www.google.com/maps/search/?api=1&query=Pluton+Joyeria+Medellin&query_place_id=" + placeId
        );
    }

    @Override
    public Optional<String> findTargetBySlug(String slug) {
        if (slug == null) return Optional.empty();
        return Optional.ofNullable(redirects.get(slug.toLowerCase()));
    }

    @Override
    public Map<String, String> findAll() {
        return redirects;
    }
}
