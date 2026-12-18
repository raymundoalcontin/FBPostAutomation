package com.healthpost.controller;

import com.healthpost.model.Post;
import com.healthpost.repository.PostRepository;
import com.healthpost.service.FacebookService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import java.nio.file.*;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@RestController @RequestMapping("/api")
public class ApiController {
    private final PostRepository posts; private final FacebookService facebook;
    @Value("${app.upload-dir:uploads}") private String uploadDir;
    public ApiController(PostRepository posts, FacebookService facebook){this.posts=posts;this.facebook=facebook;}

    @GetMapping("/health") public String health(){return "HealthPost Studio API is running.";}
    @GetMapping("/posts") public List<Post> list(){return posts.findTop20ByOrderByCreatedAtDesc();}

    @PostMapping(value="/posts", consumes="multipart/form-data")
    public Post create(@RequestParam("image") MultipartFile image, @RequestParam("caption") String caption, @RequestParam("scheduledAt") String scheduledAt){
        if(image.isEmpty()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Choose an image.");
        if(caption==null || caption.isBlank()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Caption is required.");
        String type=image.getContentType()==null?"":image.getContentType();
        if(!type.equals("image/jpeg") && !type.equals("image/png")) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Only JPG or PNG images are allowed.");
        try {
            Path dir=Path.of(uploadDir).toAbsolutePath().normalize(); Files.createDirectories(dir);
            String ext=type.equals("image/png")?".png":".jpg";
            Path target=dir.resolve(UUID.randomUUID()+ext); image.transferTo(target);
            Instant when=Instant.parse(scheduledAt);
            if(!when.isAfter(Instant.now())) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Choose a future publishing time.");
            Post post=new Post(); post.setCaption(caption.trim()); post.setImagePath(target.toString()); post.setScheduledAt(when); post.setStatus("SCHEDULED");
            return posts.save(post);
        } catch(ResponseStatusException ex){throw ex;} catch(Exception ex){throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,"Could not save the image or schedule.",ex);}
    }

    @PostMapping("/posts/{id}/publish-now") public Post publishNow(@PathVariable Long id){
        Post post=posts.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Post not found."));
        if(!post.getStatus().equals("SCHEDULED") && !post.getStatus().equals("FAILED")) throw new ResponseStatusException(HttpStatus.CONFLICT,"This post cannot be published now.");
        try{post.setStatus("PUBLISHING"); posts.saveAndFlush(post); post.setFacebookPostId(facebook.publish(post)); post.setPublishedAt(Instant.now()); post.setStatus("PUBLISHED"); post.setErrorMessage(null);}
        catch(Exception ex){post.setStatus("FAILED");post.setErrorMessage(ex.getMessage());}
        return posts.save(post);
    }
    @DeleteMapping("/posts/{id}") public void delete(@PathVariable Long id){posts.deleteById(id);}
}
