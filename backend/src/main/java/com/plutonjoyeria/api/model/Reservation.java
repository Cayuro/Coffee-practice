package com.plutonjoyeria.api.model;

import java.time.Instant;
import java.util.List;

public record Reservation(
        String id,
        String customerName,
        String customerEmail,
        String item,
        String date,
        int quantity,
        String status,
        ConsentProof consent,
        Instant createdAt
) {
    public record ConsentProof(
            String email,
            String policyVersion,
            Instant acceptedAt,
            List<String> purposes
    ) {}
}
