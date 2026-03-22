package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.TaskCreateRequest;
import com.campusconnect.backend.dto.TaskResponse;
import com.campusconnect.backend.dto.TaskUpdateRequest;
import com.campusconnect.backend.model.Task;
import com.campusconnect.backend.model.TaskStatus;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TaskService {

    private static final DateTimeFormatter ISO = DateTimeFormatter.ISO_DATE_TIME;

    private final TaskRepository taskRepository;

    public List<TaskResponse> listMine(User user) {
        return taskRepository.findByCreator_IdOrderByCreatedAtDesc(user.getId()).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public List<TaskResponse> listAccepted(User user) {
        return taskRepository.findByDoer_IdOrderByCreatedAtDesc(user.getId()).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public TaskResponse create(User user, TaskCreateRequest req) {
        Task task = Task.builder()
                .title(req.getTitle().trim())
                .description(blankToNull(req.getDescription()))
                .reward(req.getReward())
                .status(TaskStatus.OPEN)
                .creator(user)
                .createdAt(LocalDateTime.now())
                .build();
        return toResponse(taskRepository.save(task));
    }

    @Transactional
    public TaskResponse update(User user, Integer taskId, TaskUpdateRequest req) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
        if (!task.getCreator().getId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only edit your own tasks");
        }
        if (isClosed(task.getStatus())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "This task can no longer be edited");
        }

        task.setTitle(req.getTitle().trim());
        task.setDescription(blankToNull(req.getDescription()));
        task.setReward(req.getReward());
        if (req.getStatus() != null) {
            task.setStatus(req.getStatus());
        }
        return toResponse(taskRepository.save(task));
    }

    @Transactional
    public void delete(User user, Integer taskId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
        if (!task.getCreator().getId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only delete your own tasks");
        }
        if (task.getDoer() != null || task.getStatus() != TaskStatus.OPEN) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only open tasks that are not assigned to anyone can be deleted");
        }
        taskRepository.delete(task);
    }

    private static boolean isClosed(TaskStatus status) {
        return status == TaskStatus.COMPLETED
                || status == TaskStatus.CANCELLED
                || status == TaskStatus.EXPIRED;
    }

    private static String blankToNull(String s) {
        if (s == null) {
            return null;
        }
        String t = s.trim();
        return t.isEmpty() ? null : t;
    }

    private TaskResponse toResponse(Task task) {
        return TaskResponse.builder()
                .id(task.getId())
                .title(task.getTitle())
                .description(task.getDescription())
                .status(task.getStatus() != null ? task.getStatus().name() : null)
                .reward(task.getReward() != null ? task.getReward() : 0)
                .createdAt(task.getCreatedAt() != null ? task.getCreatedAt().format(ISO) : null)
                .build();
    }
}
