package com.plutonjoyeria.api.controller;

import com.plutonjoyeria.api.model.Product;
import com.plutonjoyeria.api.service.CatalogService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/products")
public class CatalogController {

    private final CatalogService catalogService;

    public CatalogController(CatalogService catalogService) {
        this.catalogService = catalogService;
    }

    @GetMapping
    public List<Product> listProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false, name = "q") String query
    ) {
        return catalogService.listProducts(category, query);
    }

    @GetMapping("/{id}")
    public Product getProduct(@PathVariable String id) {
        return catalogService.getProductById(id);
    }
}
