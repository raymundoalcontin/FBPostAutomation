package com.healthpost.repository;
import com.healthpost.model.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.Instant;
import java.util.List;
public interface PostRepository extends JpaRepository<Post,Long> {
    List<Post> findTop20ByOrderByCreatedAtDesc();
    List<Post> findTop10ByStatusAndScheduledAtLessThanEqualOrderByScheduledAtAsc(String status, Instant now);
}
