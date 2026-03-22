package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.DashboardDTO;
import com.campusconnect.backend.dto.NotificationDTO;
import com.campusconnect.backend.dto.TaskSummaryDTO;
import com.campusconnect.backend.model.Notification;
import com.campusconnect.backend.model.Task;
import com.campusconnect.backend.model.TaskStatus;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.NotificationRepository;
import com.campusconnect.backend.repository.RatingRepository;
import com.campusconnect.backend.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final TaskRepository taskRepository;
    private final RatingRepository ratingRepository;
    private final NotificationRepository notificationRepository;

    public DashboardDTO getDashboardForUser(User user) {
        Integer userId = user.getId();
        DashboardDTO dashboard = new DashboardDTO();

        int karma = user.getKarmaPoints() != null ? user.getKarmaPoints() : 0;
        dashboard.setKarmaPoints(karma);

        dashboard.setCompletedTasksCount(
                taskRepository.countByDoer_IdAndStatus(userId, TaskStatus.COMPLETED));

        Double avgRating = ratingRepository.getAverageRatingForUser(userId);
        dashboard.setAverageRating(avgRating != null ? avgRating : 0.0);

        List<Task> postedTasks =
                taskRepository.findByCreator_IdOrderByCreatedAtDesc(userId, PageRequest.of(0, 5));
        dashboard.setRecentPostedTasks(
                postedTasks.stream().map(this::mapTaskToSummary).collect(Collectors.toList()));

        List<Task> acceptedTasks =
                taskRepository.findByDoer_IdOrderByCreatedAtDesc(userId, PageRequest.of(0, 5));
        dashboard.setRecentAcceptedTasks(
                acceptedTasks.stream().map(this::mapTaskToSummary).collect(Collectors.toList()));

        List<Notification> notifications =
                notificationRepository.findByUser_IdOrderByCreatedAtDesc(userId, PageRequest.of(0, 5));
        dashboard.setRecentNotifications(
                notifications.stream().map(this::mapNotificationToDTO).collect(Collectors.toList()));

        return dashboard;
    }

    private TaskSummaryDTO mapTaskToSummary(Task task) {
        TaskSummaryDTO dto = new TaskSummaryDTO();
        dto.setId(task.getId());
        dto.setTitle(task.getTitle());
        dto.setStatus(task.getStatus() != null ? task.getStatus().name() : null);
        dto.setReward(task.getReward());
        dto.setCreatedAt(
                task.getCreatedAt() != null
                        ? task.getCreatedAt().format(DateTimeFormatter.ISO_DATE_TIME)
                        : null);
        return dto;
    }

    private NotificationDTO mapNotificationToDTO(Notification notification) {
        NotificationDTO dto = new NotificationDTO();
        dto.setId(notification.getId());
        dto.setMessage(notification.getMessage());
        dto.setRead(notification.isRead());
        dto.setCreatedAt(
                notification.getCreatedAt() != null
                        ? notification.getCreatedAt().format(DateTimeFormatter.ISO_DATE_TIME)
                        : null);
        return dto;
    }
}
