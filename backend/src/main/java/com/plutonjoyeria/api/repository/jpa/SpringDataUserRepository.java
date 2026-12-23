package com.plutonjoyeria.api.repository.jpa;

import org.springframework.context.annotation.Profile;
import org.springframework.data.jpa.repository.JpaRepository;

@Profile("postgres")
public interface SpringDataUserRepository extends JpaRepository<UserEntity, String> {}
