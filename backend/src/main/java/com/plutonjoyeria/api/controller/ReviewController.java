package com.plutonjoyeria.api.controller;

import com.plutonjoyeria.api.dto.ReviewsResponse;
import com.plutonjoyeria.api.service.ReviewService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @GetMapping
    public ReviewsResponse getGoogleReviews() {
        return reviewService.getReviews();
    }
}
