package com.plutonjoyeria.api.repository.jpa;

import com.plutonjoyeria.api.model.UserAccount;
import com.plutonjoyeria.api.repository.UserRepository;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
@Profile("postgres")
public class JpaUserRepositoryAdapter implements UserRepository {

    private final SpringDataUserRepository delegate;

    public JpaUserRepositoryAdapter(SpringDataUserRepository delegate) {
        this.delegate = delegate;
    }

    @Override
    public UserAccount save(UserAccount user) {
        UserEntity saved = delegate.save(new UserEntity(
                user.email(),
                user.name(),
                user.passwordHash(),
                user.authProvider()
        ));
        return toModel(saved);
    }

    @Override
    public Optional<UserAccount> findByEmail(String email) {
        if (email == null) return Optional.empty();
        return delegate.findById(email.toLowerCase()).map(this::toModel);
    }

    private UserAccount toModel(UserEntity e) {
        return new UserAccount(e.getName(), e.getEmail(), e.getPasswordHash(), e.getAuthProvider());
    }
}
