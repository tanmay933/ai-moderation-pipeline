package com.tanmay.moderation.dto;

import com.tanmay.moderation.ModerationStatus;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ModerationResponse {

    private Long id;
    private ModerationStatus status;
    private String reason;
    private String message;
}