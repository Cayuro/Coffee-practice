package com.plutonjoyeria.api.repository.jpa;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "reservations")
public class ReservationEntity {

    @Id
    @Column(length = 32)
    private String id;

    @Column(name = "customer_name", nullable = false, length = 120)
    private String customerName;

    @Column(name = "customer_email", nullable = false, length = 180)
    private String customerEmail;

    @Column(nullable = false, length = 160)
    private String item;

    @Column(name = "visit_date", nullable = false, length = 32)
    private String visitDate;

    @Column(nullable = false)
    private int quantity;

    @Column(nullable = false, length = 32)
    private String status;

    @Column(name = "policy_version", nullable = false, length = 16)
    private String policyVersion;

    @Column(name = "consent_accepted_at", nullable = false)
    private Instant consentAcceptedAt;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    protected ReservationEntity() {}

    public ReservationEntity(
            String id,
            String customerName,
            String customerEmail,
            String item,
            String visitDate,
            int quantity,
            String status,
            String policyVersion,
            Instant consentAcceptedAt,
            Instant createdAt
    ) {
        this.id = id;
        this.customerName = customerName;
        this.customerEmail = customerEmail.toLowerCase();
        this.item = item;
        this.visitDate = visitDate;
        this.quantity = quantity;
        this.status = status;
        this.policyVersion = policyVersion;
        this.consentAcceptedAt = consentAcceptedAt;
        this.createdAt = createdAt;
    }

    public String getId() { return id; }
    public String getCustomerName() { return customerName; }
    public String getCustomerEmail() { return customerEmail; }
    public String getItem() { return item; }
    public String getVisitDate() { return visitDate; }
    public int getQuantity() { return quantity; }
    public String getStatus() { return status; }
    public String getPolicyVersion() { return policyVersion; }
    public Instant getConsentAcceptedAt() { return consentAcceptedAt; }
    public Instant getCreatedAt() { return createdAt; }
}
