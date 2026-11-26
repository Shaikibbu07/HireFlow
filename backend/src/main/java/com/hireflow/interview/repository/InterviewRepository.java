package com.hireflow.interview.repository;

import com.hireflow.interview.entity.Interview;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Long> {
    List<Interview> findByApplicationId(Long applicationId);
    Page<Interview> findByInterviewerId(Long interviewerId, Pageable pageable);
    long countByInterviewerId(Long interviewerId);
}
