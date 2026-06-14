package com.tanmay.moderation.entity;

import com.tanmay.moderation.ModerationStatus;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Content {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;

    @Column(length = 5000)
    private String text;

    private String platform;

    @Enumerated(EnumType.STRING)
    private ModerationStatus status;

    @Column(length = 2000)
    private String moderationReason;
}