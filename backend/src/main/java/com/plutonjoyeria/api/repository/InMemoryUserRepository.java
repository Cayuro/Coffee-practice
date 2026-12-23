package com.plutonjoyeria.api.repository;

import com.plutonjoyeria.api.model.UserAccount;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@Repository
@Profile("!postgres")
public class InMemoryUserRepository implements UserRepository {

    private final Map<String, UserAccount> usersByEmail = new ConcurrentHashMap<>();

    @Override
    public UserAccount save(UserAccount user) {
        usersByEmail.put(user.email().toLowerCase(), user);
        return user;
    }

    @Override
    public Optional<UserAccount> findByEmail(String email) {
        if (email == null) return Optional.empty();
        return Optional.ofNullable(usersByEmail.get(email.toLowerCase()));
    }
}
