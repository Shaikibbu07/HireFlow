package com.hireflow.admin.service;

import com.hireflow.job.dto.JobResponse;
import com.hireflow.user.dto.UserResponse;
import com.hireflow.user.entity.Role;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface AdminService {
    Page<UserResponse> getUsers(Role role, Pageable pageable);
    void deactivateUser(Long userId);
    void activateUser(Long userId);
    Page<JobResponse> getAllJobs(Pageable pageable);
    void forceDeleteJob(Long jobId);
}
