package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.Report;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReportRepository extends JpaRepository<Report, Long> {
    List<Report> findByTaskId(Integer taskId);
    List<Report> findByResolvedFalse();
}
