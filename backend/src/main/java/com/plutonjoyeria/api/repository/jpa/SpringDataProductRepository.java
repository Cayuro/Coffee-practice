package com.plutonjoyeria.api.repository.jpa;

import org.springframework.context.annotation.Profile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

@Profile("postgres")
public interface SpringDataProductRepository extends JpaRepository<ProductEntity, String> {
    List<ProductEntity> findByAvailableTrue();
}
