package com.hireflow.application.repository;

import com.hireflow.application.entity.ApplicationStatus;
import com.hireflow.application.entity.JobApplication;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<JobApplication, Long> {
    Page<JobApplication> findByCandidateId(Long candidateId, Pageable pageable);
    Page<JobApplication> findByJobId(Long jobId, Pageable pageable);
    Page<JobApplication> findByJobIdAndStatus(Long jobId, ApplicationStatus status, Pageable pageable);
    boolean existsByCandidateIdAndJobId(Long candidateId, Long jobId);
    Optional<JobApplication> findByCandidateIdAndJobId(Long candidateId, Long jobId);
    long countByJobId(Long jobId);
    long countByJobIdAndStatus(Long jobId, ApplicationStatus status);
    long countByStatus(ApplicationStatus status);
}
