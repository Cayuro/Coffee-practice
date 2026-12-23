package com.plutonjoyeria.api.repository.jpa;

import org.springframework.context.annotation.Profile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

@Profile("postgres")
public interface SpringDataReservationRepository extends JpaRepository<ReservationEntity, String> {
    List<ReservationEntity> findByCustomerEmailIgnoreCaseOrderByCreatedAtDesc(String email);
}
