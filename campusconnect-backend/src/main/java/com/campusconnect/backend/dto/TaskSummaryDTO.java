package com.campusconnect.backend.dto;

import lombok.Data;

@Data
public class TaskSummaryDTO {
    private Integer id;
    private String title;
    private String status;
    private Integer reward;
    private String createdAt;
}