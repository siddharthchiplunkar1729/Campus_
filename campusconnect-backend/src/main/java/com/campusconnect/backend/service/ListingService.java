package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.ListingDTO;
import com.campusconnect.backend.model.Listing;
import com.campusconnect.backend.model.ListingStatus;
import com.campusconnect.backend.model.ListingType;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.ListingRepository;
import com.campusconnect.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ListingService {

    private final ListingRepository repository;
    private final UserRepository userRepository;

    public List<ListingDTO> getListingsByType(ListingType type) {
        return repository.findByTypeAndStatus(type, ListingStatus.OPEN).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public ListingDTO createListing(ListingDTO dto, String userEmail) {
        User creator = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Listing listing = Listing.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .type(dto.getType())
                .status(ListingStatus.OPEN)
                .category(dto.getCategory())
                .tags(dto.getTags())
                .reward(dto.getReward())
                .price(dto.getPrice())
                .location(dto.getLocation())
                .latitude(dto.getLatitude())
                .longitude(dto.getLongitude())
                .imageUrl(dto.getImageUrl())
                .creator(creator)
                .build();

        return mapToDTO(repository.save(listing));
    }

    @Transactional
    public ListingDTO updateStatus(Integer listingId, ListingStatus status, String userEmail) {
        Listing listing = repository.findById(listingId)
                .orElseThrow(() -> new RuntimeException("Listing not found"));
        
        // Basic auth check can be added here
        listing.setStatus(status);
        return mapToDTO(repository.save(listing));
    }

    private ListingDTO mapToDTO(Listing listing) {
        return ListingDTO.builder()
                .id(listing.getId())
                .title(listing.getTitle())
                .description(listing.getDescription())
                .type(listing.getType())
                .status(listing.getStatus())
                .category(listing.getCategory())
                .tags(listing.getTags())
                .reward(listing.getReward())
                .price(listing.getPrice())
                .location(listing.getLocation())
                .latitude(listing.getLatitude())
                .longitude(listing.getLongitude())
                .imageUrl(listing.getImageUrl())
                .creatorName(listing.getCreator().getName())
                .creatorId(listing.getCreator().getId())
                .doerName(listing.getDoer() != null ? listing.getDoer().getName() : null)
                .createdAt(listing.getCreatedAt())
                .build();
    }
}
