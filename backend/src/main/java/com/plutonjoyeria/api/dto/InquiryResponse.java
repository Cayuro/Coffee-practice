package com.plutonjoyeria.api.dto;

import java.time.Instant;

public record InquiryResponse(
        String referenceId,
        String status,
        String whatsappRedirectUrl,
        Instant createdAt
) {}
