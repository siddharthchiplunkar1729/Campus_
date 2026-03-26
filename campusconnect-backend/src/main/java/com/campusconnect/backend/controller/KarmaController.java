package com.campusconnect.backend.controller;

import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.UserRepository;
import com.campusconnect.backend.service.KarmaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/karma")
@RequiredArgsConstructor
public class KarmaController {

    private final KarmaService karmaService;
    private final UserRepository userRepository;

    @PostMapping("/redeem")
    public ResponseEntity<Void> redeemPerk(@RequestBody Map<String, Object> payload, Authentication auth) {
        User user = userRepository.findByEmail(auth.getName()).orElseThrow();
        Integer points = 0;
        String perkName = (String) payload.get("perkName");
        
        // Match perk cost (simulated logic)
        Integer perkId = (Integer) payload.get("perkId");
        if (perkId == null) return ResponseEntity.badRequest().build();
        
        if (perkId == 1) points = 500;
        else if (perkId == 2) points = 1000;
        else if (perkId == 3) points = 300;
        else if (perkId == 4) points = 200;

        boolean success = karmaService.spendKarma(user.getId(), points, perkName);
        if (success) {
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.status(400).build();
        }
    }
}
