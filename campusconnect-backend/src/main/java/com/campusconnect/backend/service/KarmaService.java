package com.campusconnect.backend.service;

import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class KarmaService {

    private final UserRepository userRepository;

    @Transactional
    public void awardKarma(Integer userId, Integer points, String reason) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        user.setKarmaPoints(user.getKarmaPoints() + points);
        userRepository.save(user);
        // In a full app, we would log the transaction here
    }

    @Transactional
    public boolean spendKarma(Integer userId, Integer points, String perkName) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (user.getKarmaPoints() < points) {
            return false;
        }
        
        user.setKarmaPoints(user.getKarmaPoints() - points);
        userRepository.save(user);
        return true;
    }
}
