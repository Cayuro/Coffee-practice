package com.plutonjoyeria.api.service;

import com.plutonjoyeria.api.dto.InquiryRequest;
import com.plutonjoyeria.api.dto.InquiryResponse;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.UUID;

@Service
public class InquiryServiceImpl implements InquiryService {

    private final RedirectService redirectService;

    public InquiryServiceImpl(RedirectService redirectService) {
        this.redirectService = redirectService;
    }

    @Override
    public InquiryResponse registerInquiry(InquiryRequest request) {
        String referenceId = "PLU-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        StringBuilder sb = new StringBuilder();
        sb.append("Hola Plutón Joyería, soy ").append(request.name().trim()).append(".");
        if (request.phone() != null && !request.phone().isBlank()) {
            sb.append("\nTeléfono: ").append(request.phone().trim());
        }
        sb.append("\nMotivo: ").append(request.topic().trim());
        sb.append("\nMensaje: ").append(request.message().trim());
        sb.append("\nRef: ").append(referenceId);

        String whatsappUrl = redirectService.resolveTarget("whatsapp", sb.toString());

        return new InquiryResponse(referenceId, "RECEIVED", whatsappUrl, Instant.now());
    }
}
