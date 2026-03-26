package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.TaskAdminDTO;
import com.campusconnect.backend.dto.UserDTO;
import com.campusconnect.backend.model.*;
import com.campusconnect.backend.repository.ListingRepository;
import com.campusconnect.backend.repository.TaskRepository;
import com.campusconnect.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserRepository userRepository;
    private final ListingRepository listingRepository;
    private final TaskRepository taskRepository;

    @GetMapping("/stats")
    public ResponseEntity<java.util.Map<String, Object>> getAdminStats() {
        var stats = new java.util.HashMap<String, Object>();
        stats.put("userCount", userRepository.count());
        stats.put("taskCount", taskRepository.count());
        stats.put("listingCount", listingRepository.count());
        stats.put("pendingUsers", userRepository.findAll().stream()
                .filter(u -> u.getStatus() == UserStatus.PENDING).count());
        stats.put("reportedIssues", 0);
        return ResponseEntity.ok(stats);
    }

    // --- User Management ---

    @GetMapping("/users")
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        List<UserDTO> users = userRepository.findAll().stream()
                .map(u -> UserDTO.builder()
                        .id(u.getId())
                        .name(u.getName())
                        .email(u.getEmail())
                        .mobile(u.getMobile())
                        .role(u.getRole().name())
                        .status(u.getStatus().name())
                        .suspended(u.getSuspended() != null && u.getSuspended())
                        .collegeIdPath(u.getCollegeIdPath())
                        .karmaPoints(u.getKarmaPoints())
                        .build())
                .collect(Collectors.toList());
        return ResponseEntity.ok(users);
    }

    @PutMapping("/users/{id}/verify")
    public ResponseEntity<Void> verifyUser(@PathVariable Integer id, @RequestParam boolean approve) {
        User user = userRepository.findById(id).orElseThrow();
        user.setStatus(approve ? UserStatus.APPROVED : UserStatus.REJECTED);
        userRepository.save(user);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/users/{id}/role")
    public ResponseEntity<Void> updateRole(@PathVariable Integer id, @RequestParam Role role) {
        User user = userRepository.findById(id).orElseThrow();
        user.setRole(role);
        userRepository.save(user);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/users/{id}/suspend")
    public ResponseEntity<Void> suspendUser(@PathVariable Integer id, @RequestParam boolean suspend) {
        User user = userRepository.findById(id).orElseThrow();
        user.setSuspended(suspend);
        userRepository.save(user);
        return ResponseEntity.ok().build();
    }

    // --- Task Management ---

    @GetMapping("/tasks")
    public ResponseEntity<List<TaskAdminDTO>> getAllTasks() {
        List<TaskAdminDTO> tasks = taskRepository.findAll().stream()
                .map(t -> TaskAdminDTO.builder()
                        .id(t.getId())
                        .title(t.getTitle())
                        .status(t.getStatus().name())
                        .reward(t.getReward())
                        .creatorName(t.getCreator().getName())
                        .doerName(t.getDoer() != null ? t.getDoer().getName() : "None")
                        .createdAt(t.getCreatedAt().format(DateTimeFormatter.ISO_DATE_TIME))
                        .build())
                .collect(Collectors.toList());
        return ResponseEntity.ok(tasks);
    }

    @PutMapping("/tasks/{id}/flag")
    public ResponseEntity<Void> flagTask(@PathVariable Integer id) {
        Task task = taskRepository.findById(id).orElseThrow();
        task.setStatus(TaskStatus.FLAGGED);
        taskRepository.save(task);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/tasks/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Integer id) {
        taskRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // Existing Listing Endpoints for Marketplace
    @GetMapping("/listings")
    public ResponseEntity<List<Listing>> getAllListings() {
        return ResponseEntity.ok(listingRepository.findAll());
    }

    @PostMapping("/listings/{id}/flag")
    public ResponseEntity<Void> flagListing(@PathVariable Integer id) {
        Listing listing = listingRepository.findById(id).orElseThrow();
        listing.setStatus(ListingStatus.FLAGGED);
        listingRepository.save(listing);
        return ResponseEntity.ok().build();
    }
}
