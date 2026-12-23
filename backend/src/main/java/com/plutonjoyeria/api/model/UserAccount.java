package com.plutonjoyeria.api.model;

public record UserAccount(
        String name,
        String email,
        String passwordHash,
        String authProvider
) {}
