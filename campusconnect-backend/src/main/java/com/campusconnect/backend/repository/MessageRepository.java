package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {

    @Query("SELECT m FROM Message m WHERE (m.sender.id = :u1 AND m.recipient.id = :u2) OR (m.sender.id = :u2 AND m.recipient.id = :u1) ORDER BY m.timestamp ASC")
    List<Message> findChatHistory(Integer u1, Integer u2);

    List<Message> findByRecipient_IdAndIsReadFalse(Integer recipientId);
}
