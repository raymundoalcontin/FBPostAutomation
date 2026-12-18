
package com.healthpost.service;

import com.healthpost.model.Post;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

import java.nio.file.Path;
import java.util.Map;

@Service
public class FacebookService {

    @Value("${app.meta.page-id:}")
    private String pageId;

    @Value("${app.meta.token:}")
    private String token;

    @Value("${app.meta.version:v23.0}")
    private String version;

    public String publish(Post post) {

        if (pageId.isBlank() || token.isBlank()) {
            throw new IllegalStateException(
                "Set META_PAGE_ID and META_PAGE_ACCESS_TOKEN first."
            );
        }

        Path image = Path.of(post.getImagePath())
                .toAbsolutePath()
                .normalize();

        if (!image.toFile().exists()) {
            throw new IllegalStateException(
                "The uploaded image file is missing on the server."
            );
        }

        String url = "https://graph.facebook.com/"
                + version + "/" + pageId + "/photos";

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();

        body.add("source", new FileSystemResource(image));
        body.add("caption", post.getCaption());
        body.add("published", "true");
        body.add("access_token", token);

        String response = RestClient.create()
                .post()
                .uri(url)
                .contentType(MediaType.MULTIPART_FORM_DATA)
                .accept(MediaType.APPLICATION_JSON)
                .body(body)
                .retrieve()
                .body(String.class);

        if (response == null || response.isBlank()) {
            throw new IllegalStateException(
                "Facebook returned an empty response."
            );
        }

        try {
            com.fasterxml.jackson.databind.ObjectMapper mapper =
                    new com.fasterxml.jackson.databind.ObjectMapper();

            Map<?, ?> result = mapper.readValue(response, Map.class);

            Object id = result.get("post_id");

            if (id == null) {
                id = result.get("id");
            }

            if (id == null) {
                throw new IllegalStateException(
                    "Facebook did not return a post ID: " + response
                );
            }

            return id.toString();

        } catch (com.fasterxml.jackson.core.JsonProcessingException ex) {
            throw new IllegalStateException(
                "Could not read Facebook's response: " + response,
                ex
            );
        }
    }
}
