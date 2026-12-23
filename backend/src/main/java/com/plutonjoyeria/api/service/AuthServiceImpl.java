package com.plutonjoyeria.api.service;

import com.plutonjoyeria.api.client.GoogleTokenVerifierClient;
import com.plutonjoyeria.api.config.PlutonProperties;
import com.plutonjoyeria.api.dto.GoogleAuthRequest;
import com.plutonjoyeria.api.dto.LoginRequest;
import com.plutonjoyeria.api.dto.RegisterRequest;
import com.plutonjoyeria.api.dto.TokenResponse;
import com.plutonjoyeria.api.exception.UnauthorizedException;
import com.plutonjoyeria.api.model.UserAccount;
import com.plutonjoyeria.api.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final GoogleTokenVerifierClient googleTokenVerifierClient;
    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private final Map<String, SessionEntry> sessionsByToken = new ConcurrentHashMap<>();
    private final SecureRandom secureRandom = new SecureRandom();
    private final Duration sessionTtl;

    public AuthServiceImpl(
            UserRepository userRepository,
            GoogleTokenVerifierClient googleTokenVerifierClient,
            PlutonProperties properties
    ) {
        this.userRepository = userRepository;
        this.googleTokenVerifierClient = googleTokenVerifierClient;
        int minutes = (properties.auth() != null && properties.auth().sessionTtlMinutes() != null)
                ? properties.auth().sessionTtlMinutes()
                : 120;
        this.sessionTtl = Duration.ofMinutes(minutes);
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
                passwordEncoder.encode(request.password()),
                "LOCAL"
        );
        return userRepository.save(account);
    }

    @Override
    public TokenResponse login(LoginRequest request) {
        String email = request.email().trim().toLowerCase();
        UserAccount user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("Correo o contraseña incorrectos."));

        if (user.passwordHash() == null || !passwordEncoder.matches(request.password(), user.passwordHash())) {
            throw new UnauthorizedException("Correo o contraseña incorrectos.");
        }

        return issueSession(user);
    }

    @Override
    public TokenResponse loginWithGoogle(GoogleAuthRequest request) {
        GoogleTokenVerifierClient.GoogleUserProfile profile =
                googleTokenVerifierClient.verifyIdToken(request.idToken());

        UserAccount user = userRepository.findByEmail(profile.email())
                .orElseGet(() -> userRepository.save(new UserAccount(
                        profile.name(),
                        profile.email(),
                        null,
                        "GOOGLE"
                )));

        return issueSession(user);
    }

    @Override
    public void logout(String authorizationHeader) {
        if (authorizationHeader != null && authorizationHeader.startsWith("Bearer ")) {
            String token = authorizationHeader.substring(7).trim();
            sessionsByToken.remove(token);
        }
    }

    @Override
    public UserAccount authenticateBearer(String authorizationHeader) {
        if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
            throw new UnauthorizedException("Debes iniciar sesión para realizar una reserva.");
        }

        String token = authorizationHeader.substring(7).trim();
        SessionEntry entry = sessionsByToken.get(token);
        if (entry == null || Instant.now().isAfter(entry.expiresAt())) {
            sessionsByToken.remove(token);
            throw new UnauthorizedException("Tu sesión expiró o no es válida. Inicia sesión nuevamente.");
        }

        return userRepository.findByEmail(entry.email())
                .orElseThrow(() -> new UnauthorizedException("Usuario no encontrado para esta sesión."));
    }

    private TokenResponse issueSession(UserAccount user) {
        String token = generateToken();
        sessionsByToken.put(token, new SessionEntry(user.email(), Instant.now().plus(sessionTtl)));
        return new TokenResponse(token, "bearer", user.name(), user.email());
    }

    private String generateToken() {
        byte[] bytes = new byte[32];
        secureRandom.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private record SessionEntry(String email, Instant expiresAt) {}
}
