package com.plutonjoyeria.api.repository;

import com.plutonjoyeria.api.model.Reservation;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

@Repository
@Profile("!postgres")
public class InMemoryReservationRepository implements ReservationRepository {

    private final List<Reservation> reservations = new CopyOnWriteArrayList<>();

    @Override
    public Reservation save(Reservation reservation) {
        reservations.add(reservation);
        return reservation;
    }

    @Override
    public List<Reservation> findByEmail(String email) {
        if (email == null) return List.of();
        return reservations.stream()
                .filter(r -> r.customerEmail().equalsIgnoreCase(email))
                .toList();
    }
}
