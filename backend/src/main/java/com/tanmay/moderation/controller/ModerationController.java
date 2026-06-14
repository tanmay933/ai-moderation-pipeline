package com.tanmay.moderation.controller;

import com.tanmay.moderation.dto.ContentRequest;
import com.tanmay.moderation.dto.ModerationResponse;
import com.tanmay.moderation.entity.Content;
import com.tanmay.moderation.service.ContentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/moderation")
@RequiredArgsConstructor
public class ModerationController {

    private final ContentService contentService;

    @PostMapping
    public ModerationResponse moderateContent(@RequestBody ContentRequest request) {

        return contentService.saveContent(request);
    }

    @GetMapping
    public List<Content> getAllContent() {

        return contentService.getAllContent();
    }

    @GetMapping("/review")
    public List<Content> getReviewQueue() {

        return contentService.getReviewQueue();
    }
}