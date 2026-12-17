package com.plutonjoyeria.api.service;

import com.plutonjoyeria.api.dto.InquiryRequest;
import com.plutonjoyeria.api.dto.InquiryResponse;

public interface InquiryService {
    InquiryResponse registerInquiry(InquiryRequest request);
}
