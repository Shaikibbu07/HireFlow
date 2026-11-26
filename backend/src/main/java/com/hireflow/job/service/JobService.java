package com.hireflow.job.service;

import com.hireflow.job.dto.CreateJobRequest;
import com.hireflow.job.dto.JobResponse;
import com.hireflow.job.dto.JobSearchCriteria;
import com.hireflow.job.dto.UpdateJobRequest;
import com.hireflow.job.dto.UpdateJobStatusRequest;
import com.hireflow.job.entity.Job;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface JobService {
    JobResponse createJob(Long userId, CreateJobRequest request);
    JobResponse updateJob(Long userId, Long jobId, UpdateJobRequest request);
    JobResponse updateJobStatus(Long userId, Long jobId, UpdateJobStatusRequest request);
    void deleteJob(Long userId, Long jobId);
    JobResponse getJobById(Long id);
    Job getJobEntityById(Long id);
    Page<JobResponse> searchJobs(JobSearchCriteria criteria, Pageable pageable);
    Page<JobResponse> getRecruiterJobs(Long userId, Pageable pageable);
    Page<JobResponse> getAllJobsAdmin(Pageable pageable);
}
