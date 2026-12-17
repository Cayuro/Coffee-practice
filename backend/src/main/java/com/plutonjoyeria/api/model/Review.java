package com.plutonjoyeria.api.model;

public record Review(
        String id,
        String author,
        String initials,
        String date,
        int rating,
        String text
) {}
