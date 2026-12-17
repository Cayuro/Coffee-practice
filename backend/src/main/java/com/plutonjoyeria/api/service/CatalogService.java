package com.plutonjoyeria.api.service;

import com.plutonjoyeria.api.model.Product;

import java.util.List;

public interface CatalogService {
    List<Product> listProducts(String category, String query);
    Product getProductById(String id);
}
