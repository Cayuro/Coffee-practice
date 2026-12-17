package com.plutonjoyeria.api.dto;

import com.plutonjoyeria.api.model.Review;

import java.util.List;

public record ReviewsResponse(
        String source,
        double rating,
        int totalReviews,
        String googleReviewsUrl,
        String googleWriteReviewUrl,
        List<Review> reviews
) {}
