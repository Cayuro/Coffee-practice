package com.plutonjoyeria.api.service;

import com.plutonjoyeria.api.dto.ReservationRequest;
import com.plutonjoyeria.api.model.Reservation;
import com.plutonjoyeria.api.model.UserAccount;

import java.util.List;

public interface ReservationService {
    Reservation createReservation(UserAccount user, ReservationRequest request);
    List<Reservation> listForUser(UserAccount user);
}
