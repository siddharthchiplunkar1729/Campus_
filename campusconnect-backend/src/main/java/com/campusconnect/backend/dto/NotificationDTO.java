package com.campusconnect.backend.dto;

import lombok.Data;

@Data
public class NotificationDTO {
    private Integer id;
    private String message;
    private boolean read;
    private String createdAt;
}