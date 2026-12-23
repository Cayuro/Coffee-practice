package com.plutonjoyeria.api.repository.jpa;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "products")
public class ProductEntity {

    @Id
    @Column(length = 64)
    private String id;

    @Column(nullable = false, length = 160)
    private String name;

    @Column(nullable = false, length = 64)
    private String category;

    private Long price;

    @Column(nullable = false, length = 64)
    private String ref;

    @Column(nullable = false, length = 240)
    private String specs;

    @Column(length = 64)
    private String badge;

    @Column(nullable = false, length = 255)
    private String image;

    @Column(name = "hover_image", length = 255)
    private String hoverImage;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private boolean available = true;

    protected ProductEntity() {}

    public String getId() { return id; }
    public String getName() { return name; }
    public String getCategory() { return category; }
    public Long getPrice() { return price; }
    public String getRef() { return ref; }
    public String getSpecs() { return specs; }
    public String getBadge() { return badge; }
    public String getImage() { return image; }
    public String getHoverImage() { return hoverImage; }
    public String getDescription() { return description; }
    public boolean isAvailable() { return available; }
}
