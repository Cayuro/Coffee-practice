package com.plutonjoyeria.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class PlutonApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(PlutonApiApplication.class, args);
    }
}
