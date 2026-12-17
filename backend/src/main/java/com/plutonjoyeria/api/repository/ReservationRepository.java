package com.plutonjoyeria.api.repository;

import com.plutonjoyeria.api.model.Reservation;

import java.util.List;

public interface ReservationRepository {
    Reservation save(Reservation reservation);
    List<Reservation> findByEmail(String email);
}
