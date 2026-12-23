package com.plutonjoyeria.api.repository.jpa;

import com.plutonjoyeria.api.model.Reservation;
import com.plutonjoyeria.api.repository.ReservationRepository;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
@Profile("postgres")
public class JpaReservationRepositoryAdapter implements ReservationRepository {

    private final SpringDataReservationRepository delegate;

    public JpaReservationRepositoryAdapter(SpringDataReservationRepository delegate) {
        this.delegate = delegate;
    }

    @Override
    public Reservation save(Reservation r) {
        ReservationEntity saved = delegate.save(new ReservationEntity(
                r.id(),
                r.customerName(),
                r.customerEmail(),
                r.item(),
                r.date(),
                r.quantity(),
                r.status(),
                r.consent().policyVersion(),
                r.consent().acceptedAt(),
                r.createdAt()
        ));
        return toModel(saved);
    }

    @Override
    public List<Reservation> findByEmail(String email) {
        if (email == null) return List.of();
        return delegate.findByCustomerEmailIgnoreCaseOrderByCreatedAtDesc(email)
                .stream()
                .map(this::toModel)
                .toList();
    }

    private Reservation toModel(ReservationEntity e) {
        return new Reservation(
                e.getId(),
                e.getCustomerName(),
                e.getCustomerEmail(),
                e.getItem(),
                e.getVisitDate(),
                e.getQuantity(),
                e.getStatus(),
                new Reservation.ConsentProof(
                        e.getCustomerEmail(),
                        e.getPolicyVersion(),
                        e.getConsentAcceptedAt(),
                        List.of("booking")
                ),
                e.getCreatedAt()
        );
    }
}
