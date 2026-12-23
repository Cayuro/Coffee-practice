package com.plutonjoyeria.api.dto;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;

public record GoogleAuthRequest(
        @NotBlank(message = "El token de Google es obligatorio")
        String idToken,

        @AssertTrue(message = "Debes aceptar la Política de Privacidad (Ley 1581) y los Términos y Condiciones")
        boolean consentAccepted
) {}
