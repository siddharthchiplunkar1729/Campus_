package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.Listing;
import com.campusconnect.backend.model.ListingType;
import com.campusconnect.backend.model.ListingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ListingRepository extends JpaRepository<Listing, Integer> {
    List<Listing> findByType(ListingType type);
    List<Listing> findByTypeAndStatus(ListingType type, ListingStatus status);
    List<Listing> findByCreatorId(Integer creatorId);
    List<Listing> findByDoerId(Integer doerId);
}
