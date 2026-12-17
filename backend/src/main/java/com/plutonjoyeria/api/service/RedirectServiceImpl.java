package com.plutonjoyeria.api.service;

import com.plutonjoyeria.api.exception.ResourceNotFoundException;
import com.plutonjoyeria.api.repository.RedirectRepository;
import org.springframework.stereotype.Service;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Map;

@Service
public class RedirectServiceImpl implements RedirectService {

    private final RedirectRepository redirectRepository;

    public RedirectServiceImpl(RedirectRepository redirectRepository) {
        this.redirectRepository = redirectRepository;
    }

    @Override
    public String resolveTarget(String slug, String message) {
        String target = redirectRepository.findTargetBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Redirección no encontrada: " + slug));

        if ("whatsapp".equalsIgnoreCase(slug) && message != null && !message.isBlank()) {
            return target + "?text=" + URLEncoder.encode(message.trim(), StandardCharsets.UTF_8);
        }
        return target;
    }

    @Override
    public Map<String, String> listRedirects() {
        return redirectRepository.findAll();
    }
}
