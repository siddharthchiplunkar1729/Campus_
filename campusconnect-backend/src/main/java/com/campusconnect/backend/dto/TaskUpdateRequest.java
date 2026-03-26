package com.campusconnect.backend.dto;

import com.campusconnect.backend.model.TaskStatus;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class TaskUpdateRequest {

    @NotBlank
    @Size(max = 200)
    private String title;

    @Size(max = 4000)
    private String description;

    @NotNull
    @Min(0)
    private Integer reward;

    private String category;
    private String location;
    private Boolean urgent;

    /** If null, status is left unchanged. */
    private TaskStatus status;
}
