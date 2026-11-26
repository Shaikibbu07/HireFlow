package com.hireflow.job.repository;

import com.hireflow.job.entity.Job;
import com.hireflow.job.entity.JobStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface JobRepository extends JpaRepository<Job, Long>, JpaSpecificationExecutor<Job> {
    Page<Job> findByStatus(JobStatus status, Pageable pageable);
    Page<Job> findByRecruiterId(Long recruiterId, Pageable pageable);
    long countByRecruiterId(Long recruiterId);
    long countByStatus(JobStatus status);
}
