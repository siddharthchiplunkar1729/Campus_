package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.Notification;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Integer> {

    List<Notification> findByUser_IdOrderByCreatedAtDesc(Integer userId, Pageable pageable);

    List<Notification> findByUser_IdOrderByCreatedAtDesc(Integer userId);
}
