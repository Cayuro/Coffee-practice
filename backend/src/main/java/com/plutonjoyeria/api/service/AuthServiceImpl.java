package com.plutonjoyeria.api.service;

import com.plutonjoyeria.api.dto.LoginRequest;
import com.plutonjoyeria.api.dto.RegisterRequest;
import com.plutonjoyeria.api.dto.TokenResponse;
import com.plutonjoyeria.api.exception.UnauthorizedException;
import com.plutonjoyeria.api.model.UserAccount;
import com.plutonjoyeria.api.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.HexFormat;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final Map<String, String> sessionsByToken = new ConcurrentHashMap<>();
    private final SecureRandom secureRandom = new SecureRandom();

    public AuthServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserAccount register(RegisterRequest request) {
        String email = request.email().trim().toLowerCase();
        if (userRepository.findByEmail(email).isPresent()) {
            throw new IllegalArgumentException("Ya existe una cuenta registrada con ese correo.");
        }

        UserAccount account = new UserAccount(
                request.name().trim(),
                email,
                hashPassword(request.password())
        );
        return userRepository.save(account);
    }

    @Override
    public TokenResponse login(LoginRequest request) {
        String email = request.email().trim().toLowerCase();
        UserAccount user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("Correo o contraseña incorrectos."));

        if (!user.passwordHash().equals(hashPassword(request.password()))) {
            throw new UnauthorizedException("Correo o contraseña incorrectos.");
        }

        String token = generateToken();
        sessionsByToken.put(token, user.email());

        return new TokenResponse(token, "bearer", user.name(), user.email());
    }

    @Override
    public UserAccount authenticateBearer(String authorizationHeader) {
        if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
            throw new UnauthorizedException("Debes iniciar sesión para realizar una reserva.");
        }

        String token = authorizationHeader.substring(7).trim();
        String email = sessionsByToken.get(token);
        if (email == null) {
            throw new UnauthorizedException("Tu sesión expiró o el token no es válido.");
        }

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("Usuario no encontrado para esta sesión."));
    }

    private String generateToken() {
        byte[] bytes = new byte[32];
        secureRandom.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private String hashPassword(String raw) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] digest = md.digest(("pluton-v1:" + raw).getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 no disponible", ex);
        }
    }
}
