package com.plutonjoyeria.api.repository.jpa;

import com.plutonjoyeria.api.model.Product;
import com.plutonjoyeria.api.repository.ProductRepository;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@Profile("postgres")
public class JpaProductRepositoryAdapter implements ProductRepository {

    private final SpringDataProductRepository delegate;

    public JpaProductRepositoryAdapter(SpringDataProductRepository delegate) {
        this.delegate = delegate;
    }

    @Override
    public List<Product> findAll() {
        return delegate.findByAvailableTrue().stream().map(this::toModel).toList();
    }

    @Override
    public Optional<Product> findById(String id) {
        return delegate.findById(id).map(this::toModel);
    }

    private Product toModel(ProductEntity e) {
        return new Product(
                e.getId(),
                e.getName(),
                e.getCategory(),
                e.getPrice(),
                e.getRef(),
                e.getSpecs(),
                e.getBadge(),
                e.getImage(),
                e.getHoverImage(),
                e.getDescription()
        );
    }
}
