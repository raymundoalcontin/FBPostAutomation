
package com.healthpost.service;

import com.healthpost.model.Post;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

import java.nio.file.Path;
import java.util.Map;
import com.fasterxml.jackson.databind.ObjectMapper;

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
                "Facebook Page ID or access token is missing."
            );
        }

        Path image = Path.of(post.getImagePath())
                .toAbsolutePath()
                .normalize();

        if (!image.toFile().exists()) {
            throw new IllegalStateException(
                "Uploaded image file is missing."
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

        try {
            ObjectMapper mapper = new ObjectMapper();
            Map<?, ?> result = mapper.readValue(response, Map.class);

            Object postId = result.get("post_id");

            if (postId == null) {
                throw new IllegalStateException(
                    "Facebook published the photo but did not return "
                    + "a Page post ID. Response: " + response
                );
            }

            return postId.toString();

        } catch (com.fasterxml.jackson.core.JsonProcessingException ex) {
            throw new IllegalStateException(
                "Could not parse Facebook response: " + response,
                ex
            );
        }
    }
}
