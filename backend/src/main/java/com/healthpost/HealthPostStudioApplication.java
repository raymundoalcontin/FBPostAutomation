package com.healthpost;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class HealthPostStudioApplication {
    public static void main(String[] args) { SpringApplication.run(HealthPostStudioApplication.class, args); }
}
