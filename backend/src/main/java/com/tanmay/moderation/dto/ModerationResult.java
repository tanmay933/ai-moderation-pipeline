package com.tanmay.moderation.dto;

import com.tanmay.moderation.ModerationStatus;

public class ModerationResult {

    private ModerationStatus status;
    private String reason;

    public ModerationResult() {
    }

    public ModerationResult(ModerationStatus status, String reason) {
        this.status = status;
        this.reason = reason;
    }

    public ModerationStatus getStatus() {
        return status;
    }

    public void setStatus(ModerationStatus status) {
        this.status = status;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }
}