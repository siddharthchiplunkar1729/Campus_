package com.campusconnect.backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class DashboardDTO {
    private int karmaPoints;
    private int completedTasksCount;
    private double averageRating;
    private List<TaskSummaryDTO> recentPostedTasks;
    private List<TaskSummaryDTO> recentAcceptedTasks;
    private List<NotificationDTO> recentNotifications;
}