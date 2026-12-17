package com.plutonjoyeria.api.controller;

import com.plutonjoyeria.api.dto.LoginRequest;
import com.plutonjoyeria.api.dto.RegisterRequest;
import com.plutonjoyeria.api.dto.TokenResponse;
import com.plutonjoyeria.api.model.UserAccount;
import com.plutonjoyeria.api.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> register(@Valid @RequestBody RegisterRequest request) {
        UserAccount created = authService.register(request);
        return Map.of(
                "status", "CREATED",
                "name", created.name(),
                "email", created.email(),
                "message", "Cuenta creada correctamente. Ahora inicia sesión para reservar."
        );
    }

    @PostMapping("/token")
    public TokenResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }
}
