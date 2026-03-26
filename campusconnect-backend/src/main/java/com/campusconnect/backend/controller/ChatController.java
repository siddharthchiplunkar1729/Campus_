package com.campusconnect.backend.controller;

import com.campusconnect.backend.model.Message;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.MessageRepository;
import com.campusconnect.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;
    private final MessageRepository messageRepository;
    private final UserRepository userRepository;

    @MessageMapping("/chat.send")
    public void sendMessage(@Payload Map<String, Object> payload) {
        Integer senderId = (Integer) payload.get("senderId");
        Integer recipientId = (Integer) payload.get("recipientId");
        String content = (String) payload.get("content");
        Integer taskId = (Integer) payload.get("taskId");

        User sender = userRepository.findById(senderId).orElseThrow();
        User recipient = userRepository.findById(recipientId).orElseThrow();

        Message message = Message.builder()
                .sender(sender)
                .recipient(recipient)
                .content(content)
                .taskId(taskId)
                .build();

        Message saved = messageRepository.save(message);

        // Send to recipient
        messagingTemplate.convertAndSendToUser(
                recipient.getEmail(),
                "/queue/messages",
                saved
        );
    }

    @GetMapping("/api/chat/history")
    public ResponseEntity<List<Message>> getChatHistory(@RequestParam Integer u1, @RequestParam Integer u2) {
        return ResponseEntity.ok(messageRepository.findChatHistory(u1, u2));
    }
}
