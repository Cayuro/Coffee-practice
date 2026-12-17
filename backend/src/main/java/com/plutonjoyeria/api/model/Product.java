package com.plutonjoyeria.api.model;

public record Product(
        String id,
        String name,
        String category,
        Long price,
        String ref,
        String specs,
        String badge,
        String image,
        String hoverImage,
        String description
) {}
