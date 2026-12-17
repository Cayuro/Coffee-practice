package com.plutonjoyeria.api.controller;

import com.plutonjoyeria.api.dto.ReservationRequest;
import com.plutonjoyeria.api.model.Reservation;
import com.plutonjoyeria.api.model.UserAccount;
import com.plutonjoyeria.api.service.AuthService;
import com.plutonjoyeria.api.service.ReservationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/reservations")
public class ReservationController {

    private final AuthService authService;
    private final ReservationService reservationService;

    public ReservationController(AuthService authService, ReservationService reservationService) {
        this.authService = authService;
        this.reservationService = reservationService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Reservation createReservation(
            @RequestHeader(value = "Authorization", required = false) String authorization,
            @Valid @RequestBody ReservationRequest request
    ) {
        UserAccount user = authService.authenticateBearer(authorization);
        return reservationService.createReservation(user, request);
    }

    @GetMapping
    public List<Reservation> listReservations(
            @RequestHeader(value = "Authorization", required = false) String authorization
    ) {
        UserAccount user = authService.authenticateBearer(authorization);
        return reservationService.listForUser(user);
    }
}
