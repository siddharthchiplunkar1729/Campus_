package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.TaskCreateRequest;
import com.campusconnect.backend.dto.TaskResponse;
import com.campusconnect.backend.dto.TaskUpdateRequest;
import com.campusconnect.backend.model.Task;
import com.campusconnect.backend.model.TaskStatus;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.TaskRepository;
import com.campusconnect.backend.repository.UserRepository;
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
    private final NotificationService notificationService;
    private final KarmaService karmaService;
    private final UserRepository userRepository;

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

    public List<TaskResponse> listPublicFeed(User user) {
        // Return all OPEN tasks not created by this user
        return taskRepository.findAll().stream()
                .filter(t -> t.getStatus() == TaskStatus.OPEN)
                .filter(t -> !t.getCreator().getId().equals(user.getId()))
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public TaskResponse getTask(Integer id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
        return toResponse(task);
    }

    @Transactional
    public TaskResponse create(User user, TaskCreateRequest req) {
        // Check if user has enough karma
        if (user.getKarmaPoints() < req.getReward()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Insufficient karma points to post this task");
        }

        // Deduct karma (Escrow)
        karmaService.spendKarma(user.getId(), req.getReward(), "Task Posting: " + req.getTitle());

        Task task = Task.builder()
                .title(req.getTitle().trim())
                .description(blankToNull(req.getDescription()))
                .reward(req.getReward())
                .status(TaskStatus.OPEN)
                .creator(user)
                .createdAt(LocalDateTime.now())
                .category(req.getCategory())
                .location(req.getLocation())
                .urgent(req.getUrgent() != null ? req.getUrgent() : false)
                .build();
        return toResponse(taskRepository.save(task));
    }

    @Transactional
    public TaskResponse update(User user, Integer taskId, TaskUpdateRequest req) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
        
        // Only creator can edit text/reward/metadata if still OPEN or IN_PROGRESS
        if (task.getCreator().getId().equals(user.getId())) {
            if (task.getStatus() == TaskStatus.OPEN || task.getStatus() == TaskStatus.IN_PROGRESS) {
                task.setTitle(req.getTitle().trim());
                task.setDescription(blankToNull(req.getDescription()));
                task.setCategory(req.getCategory());
                task.setLocation(req.getLocation());
                task.setUrgent(req.getUrgent() != null ? req.getUrgent() : task.getUrgent());
                
                // If reward changes, handle the karma diff
                if (!task.getReward().equals(req.getReward())) {
                    int diff = req.getReward() - task.getReward();
                    if (diff > 0) {
                        if (!karmaService.spendKarma(user.getId(), diff, "Reward increase for: " + task.getTitle())) {
                            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Insufficient karma points to increase reward");
                        }
                    } else if (diff < 0) {
                        karmaService.awardKarma(user.getId(), Math.abs(diff), "Reward decrease for: " + task.getTitle());
                    }
                    task.setReward(req.getReward());
                }
            }
        }

        // Use dedicated methods for status transitions rather than bulk update
        if (req.getStatus() != null) {
            // Limited direct status update via this endpoint for backward compatibility/admin
            // but we encourage /finish and /complete endpoints
            task.setStatus(req.getStatus());
        }

        return toResponse(taskRepository.save(task));
    }

    @Transactional
    public TaskResponse acceptTask(User user, Integer taskId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
        
        if (task.getStatus() != TaskStatus.OPEN) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Task is no longer open");
        }
        
        task.setDoer(user);
        task.setStatus(TaskStatus.IN_PROGRESS);
        Task saved = taskRepository.save(task);
        
        notificationService.sendNotification(task.getCreator(), "Student " + user.getName() + " has accepted your task: " + task.getTitle());
        return toResponse(saved);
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
        // Refund Karma
        karmaService.awardKarma(user.getId(), task.getReward(), "Refund for deleted task: " + task.getTitle());
        taskRepository.delete(task);
    }

    @Transactional
    public TaskResponse markFinished(User user, Integer taskId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
        
        if (task.getDoer() == null || !task.getDoer().getId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only the assigned doer can mark as finished");
        }
        
        if (task.getStatus() != TaskStatus.IN_PROGRESS) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only tasks in progress can be finished");
        }
        
        task.setStatus(TaskStatus.FINISHED);
        notificationService.sendNotification(task.getCreator(), "Student " + user.getName() + " has finished the task: " + task.getTitle() + ". Please confirm completion.");
        return toResponse(taskRepository.save(task));
    }

    @Transactional
    public TaskResponse completeTask(User user, Integer taskId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
        
        if (!task.getCreator().getId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only the creator can confirm completion");
        }
        
        if (task.getStatus() != TaskStatus.FINISHED) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only finished tasks can be completed");
        }
        
        task.setStatus(TaskStatus.COMPLETED);
        
        // Award Karma to Doer
        karmaService.awardKarma(task.getDoer().getId(), task.getReward(), "Task Completed: " + task.getTitle());
        
        // Increment Completed Tasks Count for Doer
        User doer = task.getDoer();
        doer.setCompletedTasksCount(doer.getCompletedTasksCount() + 1);
        userRepository.save(doer);
        
        notificationService.sendNotification(task.getDoer(), "The creator has confirmed completion of '" + task.getTitle() + "'. You've earned " + task.getReward() + " KP!");
        return toResponse(taskRepository.save(task));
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
                .category(task.getCategory())
                .location(task.getLocation())
                .urgent(task.getUrgent())
                .creatorName(task.getCreator() != null ? task.getCreator().getName() : "Unknown")
                .creatorRating(task.getCreator() != null ? task.getCreator().getAverageRating() : 0.0)
                .doerName(task.getDoer() != null ? task.getDoer().getName() : null)
                .build();
    }
}
