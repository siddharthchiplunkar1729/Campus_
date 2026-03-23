package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.Task;
import com.campusconnect.backend.model.TaskStatus;
import com.campusconnect.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Integer> {
    List<Task> findTop5ByCreatorAndStatusNotInOrderByCreatedAtDesc(User creator, List<TaskStatus> statuses);
    List<Task> findTop5ByDoerAndStatusNotInOrderByCreatedAtDesc(User doer, List<TaskStatus> statuses);
    long countByDoerAndStatus(User doer, TaskStatus status);
}
