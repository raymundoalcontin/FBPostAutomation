
package com.healthpost.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@Service
public class SupabaseStorageService {

    @Value("${supabase.url}")
    private String supabaseUrl;

    @Value("${supabase.bucket:TOPOST}")
    private String bucket;

    @Value("${supabase.service-role-key}")
    private String serviceRoleKey;

    public String upload(MultipartFile image) throws Exception {

        String contentType = image.getContentType();

        if (!"image/jpeg".equals(contentType)
                && !"image/png".equals(contentType)) {
            throw new IllegalArgumentException(
                    "Only JPG or PNG images are allowed.");
        }

        String extension = contentType.equals("image/png")
                ? ".png" : ".jpg";

        String filename = UUID.randomUUID() + extension;

        String baseUrl = supabaseUrl.replaceAll("/+$", "");

        String uploadUrl = baseUrl
                + "/storage/v1/object/"
                + bucket + "/" + filename;

                RestClient.create()
                .post()
                .uri(uploadUrl)
                .header("apikey", serviceRoleKey)
                .header("x-upsert", "false")
                .contentType(MediaType.parseMediaType(contentType))
                .body(image.getBytes())
                .retrieve()
                .toBodilessEntity();

        return baseUrl
                + "/storage/v1/object/public/"
                + bucket + "/" + filename;
    }
}
