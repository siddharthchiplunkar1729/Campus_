package com.campusconnect.backend.controller;

import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.TaskRepository;
import com.campusconnect.backend.repository.UserRepository;
import com.campusconnect.backend.model.TaskStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;
    private final TaskRepository taskRepository;

    @GetMapping("/me")
    public ResponseEntity<Map<String, Object>> getCurrentUser(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email).orElseThrow();
        
        Map<String, Object> profile = new HashMap<>();
        profile.put("id", user.getId());
        profile.put("name", user.getName());
        profile.put("email", user.getEmail());
        profile.put("role", user.getRole());
        profile.put("karmaPoints", user.getKarmaPoints());
        profile.put("averageRating", user.getAverageRating());
        profile.put("totalRatings", user.getTotalRatings());
        
        // Count tasks completed by this user as Doer
        profile.put("completedTasksCount", taskRepository.countByDoer_IdAndStatus(user.getId(), TaskStatus.COMPLETED));
        
        return ResponseEntity.ok(profile);
    }
}
