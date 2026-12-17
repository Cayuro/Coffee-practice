package com.plutonjoyeria.api.controller;

import com.plutonjoyeria.api.service.RedirectService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/redirects")
public class RedirectController {

    private final RedirectService redirectService;

    public RedirectController(RedirectService redirectService) {
        this.redirectService = redirectService;
    }

    @GetMapping
    public Map<String, String> listRedirects() {
        return redirectService.listRedirects();
    }

    @GetMapping("/{slug}")
    public ResponseEntity<Void> redirectToTarget(
            @PathVariable String slug,
            @RequestParam(required = false) String message
    ) {
        String target = redirectService.resolveTarget(slug, message);
        return ResponseEntity.status(HttpStatus.FOUND)
                .location(URI.create(target))
                .build();
    }
}
