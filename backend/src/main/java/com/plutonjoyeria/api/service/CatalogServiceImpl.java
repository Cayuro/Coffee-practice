package com.plutonjoyeria.api.service;

import com.plutonjoyeria.api.exception.ResourceNotFoundException;
import com.plutonjoyeria.api.model.Product;
import com.plutonjoyeria.api.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CatalogServiceImpl implements CatalogService {

    private final ProductRepository productRepository;

    public CatalogServiceImpl(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public List<Product> listProducts(String category, String query) {
        String normalizedCategory = category == null ? "" : category.trim();
        String normalizedQuery = query == null ? "" : query.trim().toLowerCase();

        return productRepository.findAll().stream()
                .filter(p -> normalizedCategory.isEmpty()
                        || "Todos".equalsIgnoreCase(normalizedCategory)
                        || p.category().equalsIgnoreCase(normalizedCategory))
                .filter(p -> normalizedQuery.isEmpty()
                        || p.name().toLowerCase().contains(normalizedQuery)
                        || p.specs().toLowerCase().contains(normalizedQuery)
                        || p.category().toLowerCase().contains(normalizedQuery))
                .toList();
    }

    @Override
    public Product getProductById(String id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado: " + id));
    }
}
