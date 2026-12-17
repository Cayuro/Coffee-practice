package com.plutonjoyeria.api.repository;

import java.util.Map;
import java.util.Optional;

public interface RedirectRepository {
    Optional<String> findTargetBySlug(String slug);
    Map<String, String> findAll();
}
