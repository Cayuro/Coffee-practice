package com.plutonjoyeria.api.client;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.plutonjoyeria.api.config.PlutonProperties;
import com.plutonjoyeria.api.exception.UnauthorizedException;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class GoogleTokenVerifierClient {

    private final RestClient restClient;
    private final String expectedClientId;

    public GoogleTokenVerifierClient(PlutonProperties properties) {
        this.restClient = RestClient.builder()
                .baseUrl("https://oauth2.googleapis.com")
                .build();
        this.expectedClientId = properties.google() != null ? properties.google().clientId() : "";
    }

    public GoogleUserProfile verifyIdToken(String idToken) {
        if (expectedClientId == null || expectedClientId.isBlank()) {
            throw new UnauthorizedException("El acceso con Google aún no está habilitado en el servidor.");
        }

        try {
            GoogleTokenInfo info = restClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/tokeninfo")
                            .queryParam("id_token", idToken)
                            .build())
                    .retrieve()
                    .body(GoogleTokenInfo.class);

            if (info == null || !expectedClientId.equals(info.aud())) {
                throw new UnauthorizedException("El token de Google no corresponde a esta aplicación.");
            }
            if (!"true".equalsIgnoreCase(info.emailVerified())) {
                throw new UnauthorizedException("Tu correo de Google debe estar verificado para continuar.");
            }
            if (info.email() == null || info.email().isBlank()) {
                throw new UnauthorizedException("No pudimos obtener tu correo desde Google.");
            }

            String displayName = (info.name() != null && !info.name().isBlank())
                    ? info.name().trim()
                    : info.email().split("@")[0];

            return new GoogleUserProfile(info.sub(), info.email().trim().toLowerCase(), displayName);
        } catch (UnauthorizedException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new UnauthorizedException("No fue posible validar tu sesión con Google. Intenta nuevamente.");
        }
    }

    public record GoogleUserProfile(String sub, String email, String name) {}

    public record GoogleTokenInfo(
            String sub,
            String aud,
            String email,
            String name,
            @JsonProperty("email_verified") String emailVerified
    ) {}
}
