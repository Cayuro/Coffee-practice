package com.plutonjoyeria.api.service;

import com.plutonjoyeria.api.dto.ReservationRequest;
import com.plutonjoyeria.api.model.Reservation;
import com.plutonjoyeria.api.model.UserAccount;
import com.plutonjoyeria.api.repository.ReservationRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class ReservationServiceImpl implements ReservationService {

    private final ReservationRepository reservationRepository;

    public ReservationServiceImpl(ReservationRepository reservationRepository) {
        this.reservationRepository = reservationRepository;
    }

    @Override
    public Reservation createReservation(UserAccount user, ReservationRequest request) {
        Instant now = Instant.now();
        String id = "RES-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        String policyVersion = (request.policyVersion() == null || request.policyVersion().isBlank())
                ? "1.0"
                : request.policyVersion().trim();

        Reservation.ConsentProof consent = new Reservation.ConsentProof(
                user.email(),
                policyVersion,
                now,
                List.of("booking")
        );

        Reservation reservation = new Reservation(
                id,
                request.customerName().trim(),
                user.email(),
                request.item().trim(),
                request.date().trim(),
                request.quantity(),
                "CONFIRMED",
                consent,
                now
        );

        return reservationRepository.save(reservation);
    }

    @Override
    public List<Reservation> listForUser(UserAccount user) {
        return reservationRepository.findByEmail(user.email());
    }
}
