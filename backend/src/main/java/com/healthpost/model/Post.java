package com.healthpost.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name="posts")
public class Post {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false, length=5000) private String caption;
    @Column(nullable=false) private String imagePath;
    @Column(nullable=false) private String status = "SCHEDULED";
    private Instant scheduledAt;
    private Instant publishedAt;
    @Column(length=300) private String facebookPostId;
    @Column(length=2000) private String errorMessage;
    private Instant createdAt = Instant.now();

    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getCaption(){return caption;} public void setCaption(String v){caption=v;}
    public String getImagePath(){return imagePath;} public void setImagePath(String v){imagePath=v;}
    public String getStatus(){return status;} public void setStatus(String v){status=v;}
    public Instant getScheduledAt(){return scheduledAt;} public void setScheduledAt(Instant v){scheduledAt=v;}
    public Instant getPublishedAt(){return publishedAt;} public void setPublishedAt(Instant v){publishedAt=v;}
    public String getFacebookPostId(){return facebookPostId;} public void setFacebookPostId(String v){facebookPostId=v;}
    public String getErrorMessage(){return errorMessage;} public void setErrorMessage(String v){errorMessage=v;}
    public Instant getCreatedAt(){return createdAt;} public void setCreatedAt(Instant v){createdAt=v;}
    public String getFacebookPostUrl() {
        if (facebookPostId == null || facebookPostId.isBlank()) {
            return null;
        }
    
        return "https://www.facebook.com/" + facebookPostId;
    }
}
