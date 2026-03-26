package com.campusconnect.backend.service;

import com.campusconnect.backend.model.Rating;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.RatingRepository;
import com.campusconnect.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class RatingService {

    private final RatingRepository ratingRepository;
    private final UserRepository userRepository;
    private final KarmaService karmaService;

    @Transactional
    public Rating submitRating(Integer listingId, Integer reviewerId, Integer revieweeId, Integer score, String comment) {
        User reviewer = userRepository.findById(reviewerId).orElseThrow();
        User reviewee = userRepository.findById(revieweeId).orElseThrow();

        Rating rating = Rating.builder()
                .listingId(listingId)
                .reviewer(reviewer)
                .reviewee(reviewee)
                .score(score)
                .comment(comment)
                .build();

        Rating saved = ratingRepository.save(rating);

        // Update reviewee stats
        updateUserStats(reviewee, score);

        // Award Karma for positive ratings (e.g., 5 stars = 10 KP)
        if (score == 5) {
            karmaService.awardKarma(reviewerId, 10, "5-star rating given");
        }

        return saved;
    }

    public Map<String, Object> getUserRating(Integer userId) {
        User user = userRepository.findById(userId).orElseThrow();
        return Map.of(
            "averageRating", user.getAverageRating(),
            "totalRatings", user.getTotalRatings()
        );
    }

    private void updateUserStats(User user, Integer newScore) {
        int total = user.getTotalRatings() + 1;
        double currentTotalScore = user.getAverageRating() * user.getTotalRatings();
        double newAverage = (currentTotalScore + newScore) / total;

        user.setTotalRatings(total);
        user.setAverageRating(newAverage);
        userRepository.save(user);
    }
}
