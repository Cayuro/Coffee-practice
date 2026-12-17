package com.plutonjoyeria.api.service;

import java.util.Map;

public interface RedirectService {
    String resolveTarget(String slug, String message);
    Map<String, String> listRedirects();
}
