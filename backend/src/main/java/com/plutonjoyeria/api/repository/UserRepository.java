package com.plutonjoyeria.api.repository;

import com.plutonjoyeria.api.model.UserAccount;

import java.util.Optional;

public interface UserRepository {
    UserAccount save(UserAccount user);
    Optional<UserAccount> findByEmail(String email);
}
