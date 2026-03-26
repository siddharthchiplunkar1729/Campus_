package com.campusconnect.backend.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class TaskAdminDTO {
    private Integer id;
    private String title;
    private String status;
    private Integer reward;
    private String creatorName;
    private String doerName;
    private String createdAt;
}
