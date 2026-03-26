package com.campusconnect.backend.dto;

import com.campusconnect.backend.model.ListingStatus;
import com.campusconnect.backend.model.ListingType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ListingDTO {
    private Integer id;
    private String title;
    private String description;
    private ListingType type;
    private ListingStatus status;
    private String category;
    private String tags;
    private Integer reward;
    private Double price;
    private String location;
    private Double latitude;
    private Double longitude;
    private String imageUrl;
    private String creatorName;
    private Integer creatorId;
    private String doerName;
    private LocalDateTime createdAt;
}
