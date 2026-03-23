package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.Notification;
import com.campusconnect.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Integer> {
    List<Notification> findTop5ByUserOrderByCreatedAtDesc(User user);
}
