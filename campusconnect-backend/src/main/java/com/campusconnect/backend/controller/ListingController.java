package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.ListingDTO;
import com.campusconnect.backend.model.ListingType;
import com.campusconnect.backend.service.ListingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/listings")
@RequiredArgsConstructor
public class ListingController {

    private final ListingService service;

    @GetMapping("/type/{type}")
    public ResponseEntity<List<ListingDTO>> getListings(@PathVariable ListingType type) {
        return ResponseEntity.ok(service.getListingsByType(type));
    }

    @PostMapping
    public ResponseEntity<ListingDTO> createListing(@RequestBody ListingDTO dto, Authentication auth) {
        return ResponseEntity.ok(service.createListing(dto, auth.getName()));
    }
}
