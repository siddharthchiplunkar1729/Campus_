package com.campusconnect.backend.controller;

import com.campusconnect.backend.model.Rating;
import com.campusconnect.backend.service.RatingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ratings")
@RequiredArgsConstructor
public class RatingController {

    private final RatingService ratingService;

    @PostMapping
    public ResponseEntity<Rating> submitRating(@RequestBody Map<String, Object> payload) {
        Integer listingId = (Integer) payload.get("listingId");
        Integer reviewerId = (Integer) payload.get("reviewerId");
        Integer revieweeId = (Integer) payload.get("revieweeId");
        Integer score = (Integer) payload.get("score");
        String comment = (String) payload.get("comment");

        return ResponseEntity.ok(ratingService.submitRating(listingId, reviewerId, revieweeId, score, comment));
    }

    @GetMapping("/user/{id}")
    public ResponseEntity<Map<String, Object>> getUserRating(@PathVariable Integer id) {
        return ResponseEntity.ok(ratingService.getUserRating(id));
    }
}
