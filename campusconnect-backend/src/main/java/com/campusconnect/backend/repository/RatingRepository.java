package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.Rating;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RatingRepository extends JpaRepository<Rating, Integer> {
    List<Rating> findByRevieweeId(Integer revieweeId);
}
