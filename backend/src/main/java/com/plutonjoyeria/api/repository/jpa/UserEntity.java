package com.plutonjoyeria.api.repository.jpa;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "users")
public class UserEntity {

    @Id
    @Column(length = 180)
    private String email;

    @Column(nullable = false, length = 120)
    private String name;

    @Column(name = "password_hash", length = 255)
    private String passwordHash;

    @Column(name = "auth_provider", nullable = false, length = 32)
    private String authProvider = "LOCAL";

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();

    protected UserEntity() {}

    public UserEntity(String email, String name, String passwordHash, String authProvider) {
        this.email = email.toLowerCase();
        this.name = name;
        this.passwordHash = passwordHash;
        this.authProvider = authProvider;
        this.createdAt = Instant.now();
    }

    public String getEmail() { return email; }
    public String getName() { return name; }
    public String getPasswordHash() { return passwordHash; }
    public String getAuthProvider() { return authProvider; }
}
