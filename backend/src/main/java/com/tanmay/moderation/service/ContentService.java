package com.tanmay.moderation.service;
import java.util.List;
import com.tanmay.moderation.ModerationStatus;
import com.tanmay.moderation.ai.GeminiService;
import com.tanmay.moderation.dto.ContentRequest;
import com.tanmay.moderation.dto.ModerationResponse;
import com.tanmay.moderation.entity.Content;
import com.tanmay.moderation.repository.ContentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ContentService {

    private final ContentRepository contentRepository;
    private final GeminiService geminiService;

    public ModerationResponse saveContent(ContentRequest request) {

        ModerationStatus status;
        String moderationReason;

        if (isDirectBlock(request.getText())) {

            status = ModerationStatus.BLOCK;
            moderationReason = "Blocked by local keyword moderation";

        } else if (isSuspicious(request.getText())) {

            try {

                String aiDecision = geminiService.moderateContent(request.getText());

                status = switch (aiDecision.toUpperCase()) {
                    case "BLOCK" -> ModerationStatus.BLOCK;
                    case "REVIEW" -> ModerationStatus.REVIEW;
                    default -> ModerationStatus.ALLOW;
                };

                moderationReason = "Moderated using Gemini AI";

            } catch (Exception e) {

                status = ModerationStatus.REVIEW;
                moderationReason = "AI moderation unavailable - sent for human review";
            }

        } else {

            status = ModerationStatus.ALLOW;
            moderationReason = "Safe content detected";
        }

        Content content = Content.builder()
                .username(request.getUsername())
                .text(request.getText())
                .platform(request.getPlatform())
                .status(status)
                .moderationReason(moderationReason)
                .build();

        Content savedContent = contentRepository.save(content);

        return ModerationResponse.builder()
                .id(savedContent.getId())
                .status(savedContent.getStatus())
                .reason(savedContent.getModerationReason())
                .message("Content moderated successfully")
                .build();
    }

    private boolean isDirectBlock(String text) {

        String lowerText = text.toLowerCase();

        return lowerText.contains("kill")
                || lowerText.contains("suicide");
    }

    private boolean isSuspicious(String text) {

        String lowerText = text.toLowerCase();

        return lowerText.contains("hate")
                || lowerText.contains("nude")
                || lowerText.contains("scam");
    }
    public List<Content> getAllContent() {

    return contentRepository.findAll();
    }
    
    public List<Content> getReviewQueue() {

    return contentRepository.findByStatus(
            ModerationStatus.REVIEW
    );
}
}