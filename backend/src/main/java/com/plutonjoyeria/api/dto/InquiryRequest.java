package com.plutonjoyeria.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record InquiryRequest(
        @NotBlank(message = "El nombre es obligatorio")
        @Size(max = 120)
        String name,

        @Size(max = 40)
        String phone,

        @NotBlank(message = "El motivo es obligatorio")
        @Size(max = 160)
        String topic,

        @NotBlank(message = "El mensaje es obligatorio")
        @Size(max = 1000)
        String message
) {}
