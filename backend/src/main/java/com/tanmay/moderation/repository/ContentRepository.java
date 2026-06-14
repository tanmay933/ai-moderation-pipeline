package com.tanmay.moderation.repository;

import com.tanmay.moderation.ModerationStatus;
import com.tanmay.moderation.entity.Content;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContentRepository extends JpaRepository<Content, Long> {

    List<Content> findByStatus(ModerationStatus status);
}