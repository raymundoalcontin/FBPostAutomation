package com.healthpost.service;

import com.healthpost.model.Post;
import com.healthpost.repository.PostRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;

@Service
public class SchedulerService {
    private final PostRepository posts; private final FacebookService facebook;
    public SchedulerService(PostRepository posts, FacebookService facebook){this.posts=posts;this.facebook=facebook;}

    @Scheduled(fixedDelayString="${app.scheduler.poll-ms:30000}")
    @Transactional
    public void publishDuePosts(){
        for(Post post: posts.findTop10ByStatusAndScheduledAtLessThanEqualOrderByScheduledAtAsc("SCHEDULED", Instant.now())){
            try {
                post.setStatus("PUBLISHING"); posts.saveAndFlush(post);
                String fbId=facebook.publish(post);
                post.setFacebookPostId(fbId); post.setPublishedAt(Instant.now()); post.setStatus("PUBLISHED"); post.setErrorMessage(null);
            } catch(Exception ex){post.setStatus("FAILED"); post.setErrorMessage(ex.getMessage()==null?"Publishing failed":ex.getMessage());}
            posts.save(post);
        }
    }
}
