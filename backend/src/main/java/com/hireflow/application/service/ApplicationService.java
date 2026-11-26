package com.hireflow.application.service;

import com.hireflow.application.dto.ApplicationResponse;
import com.hireflow.application.dto.ApplyRequest;
import com.hireflow.application.dto.UpdateApplicationStatusRequest;
import com.hireflow.application.entity.JobApplication;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ApplicationService {
    ApplicationResponse apply(Long userId, Long jobId, ApplyRequest request);
    Page<ApplicationResponse> getMyApplications(Long userId, Pageable pageable);
    Page<ApplicationResponse> getJobApplications(Long userId, Long jobId, Pageable pageable);
    ApplicationResponse getApplicationById(Long userId, Long applicationId);
    JobApplication getApplicationEntityById(Long applicationId);
    ApplicationResponse updateStatus(Long userId, Long applicationId, UpdateApplicationStatusRequest request);
    void withdrawApplication(Long userId, Long applicationId);
}
