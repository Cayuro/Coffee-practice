package com.plutonjoyeria.api.service;

import com.plutonjoyeria.api.dto.GoogleAuthRequest;
import com.plutonjoyeria.api.dto.LoginRequest;
import com.plutonjoyeria.api.dto.RegisterRequest;
import com.plutonjoyeria.api.dto.TokenResponse;
import com.plutonjoyeria.api.model.UserAccount;

public interface AuthService {
    UserAccount register(RegisterRequest request);
    TokenResponse login(LoginRequest request);
    TokenResponse loginWithGoogle(GoogleAuthRequest request);
    void logout(String authorizationHeader);
    UserAccount authenticateBearer(String authorizationHeader);
}
