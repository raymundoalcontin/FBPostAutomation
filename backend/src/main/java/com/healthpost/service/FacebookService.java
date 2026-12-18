
package com.healthpost.service;

import com.healthpost.model.Post;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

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
        System.out.println("Loaded token length: " + token.length());
    System.out.println("Loaded token starts with: " + token.substring(0, 10));
        if (pageId.isBlank() || token.isBlank()) {
            throw new IllegalStateException(
                    "Facebook Page ID or access token is missing.");
        }

        String url = "https://graph.facebook.com/"
                + version + "/" + pageId + "/photos";

        MultiValueMap<String, String> body =
                new LinkedMultiValueMap<>();

        body.add("url", post.getImagePath());
        body.add("caption", post.getCaption());
        body.add("published", "true");
        body.add("access_token", token);

        String response = RestClient.create()
                .post()
                .uri(url)
                .contentType(MediaType.APPLICATION_FORM_URLENCODED)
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
                        "Facebook did not return a Page post ID. "
                                + response);
            }

            return postId.toString();

        } catch (com.fasterxml.jackson.core.JsonProcessingException ex) {
            throw new IllegalStateException(
                    "Could not parse Facebook response: " + response,
                    ex);
        }
    }
}
