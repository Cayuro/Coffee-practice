package com.plutonjoyeria.api;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class AuthAndReservationIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void fullBookingFlowWithSessionAndLogout() throws Exception {
        // 1. Register sin consentimiento Ley 1581 debe fallar con 400
        mockMvc.perform(post("/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name": "Laura Gómez",
                                  "email": "laura.test@pluton.co",
                                  "password": "password123",
                                  "consentAccepted": false
                                }
                                """))
                .andExpect(status().isBadRequest());

        // 2. Register válido -> 201
        mockMvc.perform(post("/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name": "Laura Gómez",
                                  "email": "laura.test@pluton.co",
                                  "password": "password123",
                                  "consentAccepted": true
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("CREATED"));

        // 3. Login -> 200 y access_token
        MvcResult loginResult = mockMvc.perform(post("/token")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "email": "laura.test@pluton.co",
                                  "password": "password123"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.access_token").isNotEmpty())
                .andReturn();

        JsonNode loginJson = objectMapper.readTree(loginResult.getResponse().getContentAsString());
        String token = loginJson.get("access_token").asText();

        // 4. Reservar sin token -> 401
        mockMvc.perform(post("/reservations")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "customerName": "Laura Gómez",
                                  "item": "Anillo Esmeraldas Dual",
                                  "date": "2026-12-28",
                                  "quantity": 1,
                                  "consentAccepted": true
                                }
                                """))
                .andExpect(status().isUnauthorized());

        // 5. Reservar 3 piezas -> 400
        mockMvc.perform(post("/reservations")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "customerName": "Laura Gómez",
                                  "item": "Anillo Esmeraldas Dual",
                                  "date": "2026-12-28",
                                  "quantity": 3,
                                  "consentAccepted": true
                                }
                                """))
                .andExpect(status().isBadRequest());

        // 6. Reservar 2 piezas -> 201 Created
        mockMvc.perform(post("/reservations")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "customerName": "Laura Gómez",
                                  "item": "Anillo Esmeraldas Dual",
                                  "date": "2026-12-28",
                                  "quantity": 2,
                                  "consentAccepted": true,
                                  "policyVersion": "1.0"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("CONFIRMED"))
                .andExpect(jsonPath("$.consent.policyVersion").value("1.0"));

        // 7. Logout revoca el token -> 204 y luego GET /reservations -> 401
        mockMvc.perform(post("/logout")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/reservations")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isUnauthorized());
    }
}
