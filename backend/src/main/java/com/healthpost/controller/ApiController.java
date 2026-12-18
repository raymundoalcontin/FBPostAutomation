
package com.healthpost.controller;

import com.healthpost.model.Post;
import com.healthpost.repository.PostRepository;
import com.healthpost.service.FacebookService;
import com.healthpost.service.SupabaseStorageService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api")
public class ApiController {

    private final PostRepository posts;
    private final FacebookService facebook;
    private final SupabaseStorageService storage;

    public ApiController(
            PostRepository posts,
            FacebookService facebook,
            SupabaseStorageService storage) {
        this.posts = posts;
        this.facebook = facebook;
        this.storage = storage;
    }

    @GetMapping("/health")
    public String health() {
        return "HealthPost Studio API is running.";
    }

    @GetMapping("/posts")
    public List<Post> list() {
        return posts.findTop20ByOrderByCreatedAtDesc();
    }

    @PostMapping(value = "/posts", consumes = "multipart/form-data")
    public Post create(
            @RequestParam("image") MultipartFile image,
            @RequestParam("caption") String caption,
            @RequestParam("scheduledAt") String scheduledAt) {

        if (image.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Choose an image.");
        }

        if (caption == null || caption.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Caption is required.");
        }

        String type = image.getContentType() == null
                ? "" : image.getContentType();

        if (!type.equals("image/jpeg") && !type.equals("image/png")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only JPG or PNG images are allowed.");
        }

        try {
            Instant when = Instant.parse(scheduledAt);

            if (!when.isAfter(Instant.now())) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Choose a future publishing time.");
            }

            // Upload image to Supabase Storage
            String imageUrl = storage.upload(image);

            // Save Supabase public URL in database
            Post post = new Post();
            post.setCaption(caption.trim());
            post.setImagePath(imageUrl);
            post.setScheduledAt(when);
            post.setStatus("SCHEDULED");

            return posts.save(post);

        } catch (ResponseStatusException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Could not upload image or schedule post: "
                            + ex.getMessage(),
                    ex);
        }
    }

    @PostMapping("/posts/{id}/publish-now")
    public Post publishNow(@PathVariable Long id) {

        Post post = posts.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Post not found."));

        if (!post.getStatus().equals("SCHEDULED")
                && !post.getStatus().equals("FAILED")) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This post cannot be published now.");
        }

        try {
            post.setStatus("PUBLISHING");
            posts.saveAndFlush(post);

            post.setFacebookPostId(facebook.publish(post));
            post.setPublishedAt(Instant.now());
            post.setStatus("PUBLISHED");
            post.setErrorMessage(null);

        } catch (Exception ex) {
            ex.printStackTrace();
            post.setStatus("FAILED");
            post.setErrorMessage(ex.getMessage());
        }

        return posts.save(post);
    }

    @DeleteMapping("/posts/{id}")
    public void delete(@PathVariable Long id) {
        posts.deleteById(id);
    }
}
