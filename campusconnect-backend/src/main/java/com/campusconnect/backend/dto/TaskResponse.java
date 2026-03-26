package com.campusconnect.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TaskResponse {
    private Integer id;
    private String title;
    private String description;
    private String status;
    private Integer reward;
    private String createdAt;
    private String category;
    private String location;
    private Boolean urgent;
    private String creatorName;
    private Double creatorRating;
    private String doerName;
}
