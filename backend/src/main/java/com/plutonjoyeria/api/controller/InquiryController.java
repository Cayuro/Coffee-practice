package com.plutonjoyeria.api.controller;

import com.plutonjoyeria.api.dto.InquiryRequest;
import com.plutonjoyeria.api.dto.InquiryResponse;
import com.plutonjoyeria.api.service.InquiryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/inquiries")
public class InquiryController {

    private final InquiryService inquiryService;

    public InquiryController(InquiryService inquiryService) {
        this.inquiryService = inquiryService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public InquiryResponse createInquiry(@Valid @RequestBody InquiryRequest request) {
        return inquiryService.registerInquiry(request);
    }
}
