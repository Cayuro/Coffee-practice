package com.plutonjoyeria.api.dto;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record ReservationRequest(
        @NotBlank(message = "El nombre es obligatorio")
        String customerName,

        @NotBlank(message = "Selecciona una joya o cita")
        String item,

        @NotBlank(message = "La fecha es obligatoria")
        String date,

        @Min(value = 1, message = "Mínimo 1 pieza o cupo")
        @Max(value = 2, message = "Máximo 2 piezas por reserva")
        int quantity,

        @AssertTrue(message = "Debes autorizar el tratamiento de datos personales (Ley 1581)")
        boolean consentAccepted,

        String policyVersion
) {}
