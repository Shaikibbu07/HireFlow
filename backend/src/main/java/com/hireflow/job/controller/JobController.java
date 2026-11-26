package com.hireflow.job.controller;

import com.hireflow.auth.security.CustomUserDetails;
import com.hireflow.common.response.ApiResponse;
import com.hireflow.common.response.PagedResponse;
import com.hireflow.job.dto.CreateJobRequest;
import com.hireflow.job.dto.JobResponse;
import com.hireflow.job.dto.JobSearchCriteria;
import com.hireflow.job.dto.UpdateJobRequest;
import com.hireflow.job.dto.UpdateJobStatusRequest;
import com.hireflow.job.entity.EmploymentType;
import com.hireflow.job.service.JobService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;

@RestController
@RequestMapping("/api/v1/jobs")
@RequiredArgsConstructor
@Tag(name = "Jobs", description = "Endpoints for job postings, search, and status lifecycle")
public class JobController {

    private final JobService jobService;

    @PostMapping
    @PreAuthorize("hasRole('RECRUITER')")
    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Create a new job posting (as DRAFT)")
    public ResponseEntity<ApiResponse<JobResponse>> createJob(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody CreateJobRequest request
    ) {
        JobResponse response = jobService.createJob(userDetails.getId(), request);
        return new ResponseEntity<>(ApiResponse.success(response, "Job created successfully as DRAFT"), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('RECRUITER')")
    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Update an existing job posting")
    public ResponseEntity<ApiResponse<JobResponse>> updateJob(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id,
            @Valid @RequestBody UpdateJobRequest request
    ) {
        JobResponse response = jobService.updateJob(userDetails.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Job updated successfully"));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('RECRUITER')")
    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Update job status (DRAFT -> OPEN -> CLOSED)")
    public ResponseEntity<ApiResponse<JobResponse>> updateJobStatus(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id,
            @Valid @RequestBody UpdateJobStatusRequest request
    ) {
        JobResponse response = jobService.updateJobStatus(userDetails.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Job status updated to " + response.getStatus()));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('RECRUITER', 'ADMIN')")
    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Delete a draft job (or force delete by admin)")
    public ResponseEntity<ApiResponse<Void>> deleteJob(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id
    ) {
        jobService.deleteJob(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.success(null, "Job deleted successfully"));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get job details by ID (public)")
    public ResponseEntity<ApiResponse<JobResponse>> getJobById(@PathVariable Long id) {
        JobResponse response = jobService.getJobById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping
    @Operation(summary = "Search open jobs with filters and pagination (public)")
    public ResponseEntity<PagedResponse<JobResponse>> searchJobs(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) EmploymentType employmentType,
            @RequestParam(required = false) Integer experienceLevel,
            @RequestParam(required = false) BigDecimal minSalary,
            @RequestParam(required = false) BigDecimal maxSalary,
            Pageable pageable
    ) {
        JobSearchCriteria criteria = JobSearchCriteria.builder()
                .keyword(keyword)
                .location(location)
                .employmentType(employmentType)
                .experienceLevel(experienceLevel)
                .minSalary(minSalary)
                .maxSalary(maxSalary)
                .build();
        return ResponseEntity.ok(PagedResponse.from(jobService.searchJobs(criteria, pageable)));
    }

    @GetMapping("/my-jobs")
    @PreAuthorize("hasRole('RECRUITER')")
    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Get jobs created by currently logged-in recruiter")
    public ResponseEntity<PagedResponse<JobResponse>> getMyJobs(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            Pageable pageable
    ) {
        return ResponseEntity.ok(PagedResponse.from(jobService.getRecruiterJobs(userDetails.getId(), pageable)));
    }
}
