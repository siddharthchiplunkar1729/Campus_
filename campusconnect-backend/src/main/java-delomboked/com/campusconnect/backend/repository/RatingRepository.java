package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.Rating;
import com.campusconnect.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface RatingRepository extends JpaRepository<Rating, Integer> {
    @Query("SELECT AVG(r.score) FROM Rating r WHERE r.ratedUser = :user")
    Optional<Double> getAverageRatingForUser(@Param("user") User user);
}
