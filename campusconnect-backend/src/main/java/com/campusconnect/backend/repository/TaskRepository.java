package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.Task;
import com.campusconnect.backend.model.TaskStatus;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Integer> {

    List<Task> findByCreator_IdOrderByCreatedAtDesc(Integer creatorId, Pageable pageable);

    List<Task> findByDoer_IdOrderByCreatedAtDesc(Integer doerId, Pageable pageable);

    int countByDoer_IdAndStatus(Integer doerId, TaskStatus status);

    List<Task> findByCreator_IdOrderByCreatedAtDesc(Integer creatorId);

    List<Task> findByDoer_IdOrderByCreatedAtDesc(Integer doerId);
}
