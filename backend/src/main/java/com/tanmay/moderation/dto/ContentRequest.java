package com.tanmay.moderation.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ContentRequest {

    private String username;
    private String text;
    private String platform;
}