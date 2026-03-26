package com.campusconnect.backend.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserDTO {
    private Integer id;
    private String name;
    private String email;
    private String mobile;
    private String role;
    private String status;
    private boolean suspended;
    private String collegeIdPath;
    private Integer karmaPoints;
}
