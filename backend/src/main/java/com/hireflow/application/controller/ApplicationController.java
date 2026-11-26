package com.hireflow.application.controller;

import com.hireflow.application.dto.ApplicationResponse;
import com.hireflow.application.dto.ApplyRequest;
import com.hireflow.application.dto.UpdateApplicationStatusRequest;
import com.hireflow.application.service.ApplicationService;
import com.hireflow.auth.security.CustomUserDetails;
import com.hireflow.common.response.ApiResponse;
import com.hireflow.common.response.PagedResponse;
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
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Applications", description = "Endpoints for job applications and recruiter candidate management")
public class ApplicationController {

    private final ApplicationService applicationService;

    @PostMapping("/jobs/{jobId}/applications")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Apply for a job")
    public ResponseEntity<ApiResponse<ApplicationResponse>> apply(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long jobId,
            @RequestBody ApplyRequest request
    ) {
        ApplicationResponse response = applicationService.apply(userDetails.getId(), jobId, request);
        return new ResponseEntity<>(ApiResponse.success(response, "Application submitted successfully"), HttpStatus.CREATED);
    }

    @GetMapping("/candidate/applications")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Get current candidate's applications")
    public ResponseEntity<PagedResponse<ApplicationResponse>> getMyApplications(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            Pageable pageable
    ) {
        return ResponseEntity.ok(PagedResponse.from(applicationService.getMyApplications(userDetails.getId(), pageable)));
    }

    @GetMapping("/jobs/{jobId}/applications")
    @PreAuthorize("hasAnyRole('RECRUITER', 'ADMIN')")
    @Operation(summary = "Recruiter view applicants for a job")
    public ResponseEntity<PagedResponse<ApplicationResponse>> getJobApplicants(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long jobId,
            Pageable pageable
    ) {
        return ResponseEntity.ok(PagedResponse.from(applicationService.getJobApplications(userDetails.getId(), jobId, pageable)));
    }

    @GetMapping("/applications/{id}")
    @Operation(summary = "Get application details")
    public ResponseEntity<ApiResponse<ApplicationResponse>> getApplicationById(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id
    ) {
        ApplicationResponse response = applicationService.getApplicationById(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PatchMapping("/applications/{id}/status")
    @PreAuthorize("hasAnyRole('RECRUITER', 'ADMIN')")
    @Operation(summary = "Update application status (state machine transition)")
    public ResponseEntity<ApiResponse<ApplicationResponse>> updateStatus(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id,
            @Valid @RequestBody UpdateApplicationStatusRequest request
    ) {
        ApplicationResponse response = applicationService.updateStatus(userDetails.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Application status updated to " + response.getStatus()));
    }

    @DeleteMapping("/applications/{id}")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Withdraw application")
    public ResponseEntity<ApiResponse<Void>> withdraw(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id
    ) {
        applicationService.withdrawApplication(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.success(null, "Application withdrawn"));
    }
}
