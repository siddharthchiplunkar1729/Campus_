package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.NotificationDTO;
import com.campusconnect.backend.model.Notification;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public void sendNotification(User user, String message) {
        Notification notification = Notification.builder()
                .user(user)
                .message(message)
                .isRead(false)
                .createdAt(LocalDateTime.now())
                .build();
        notificationRepository.save(notification);
    }

    public List<NotificationDTO> listMine(User user) {
        return notificationRepository.findByUser_IdOrderByCreatedAtDesc(user.getId(), org.springframework.data.domain.PageRequest.of(0, 50))
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    private NotificationDTO toDTO(Notification n) {
        NotificationDTO dto = new NotificationDTO();
        dto.setId(n.getId());
        dto.setMessage(n.getMessage());
        dto.setRead(n.isRead());
        dto.setCreatedAt(n.getCreatedAt().format(DateTimeFormatter.ISO_DATE_TIME));
        return dto;
    }
}
