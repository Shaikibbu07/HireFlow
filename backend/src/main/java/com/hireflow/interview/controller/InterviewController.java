package com.hireflow.interview.controller;

import com.hireflow.auth.security.CustomUserDetails;
import com.hireflow.common.response.ApiResponse;
import com.hireflow.common.response.PagedResponse;
import com.hireflow.interview.dto.InterviewFeedbackRequest;
import com.hireflow.interview.dto.InterviewResponse;
import com.hireflow.interview.dto.ScheduleInterviewRequest;
import com.hireflow.interview.dto.UpdateInterviewRequest;
import com.hireflow.interview.service.InterviewService;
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
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/interviews")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Interviews", description = "Endpoints for scheduling interviews, feedback, and tracking outcomes")
public class InterviewController {

    private final InterviewService interviewService;

    @PostMapping
    @PreAuthorize("hasRole('RECRUITER')")
    @Operation(summary = "Schedule interview for shortlisted applicant")
    public ResponseEntity<ApiResponse<InterviewResponse>> schedule(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody ScheduleInterviewRequest request
    ) {
        InterviewResponse response = interviewService.scheduleInterview(userDetails.getId(), request);
        return new ResponseEntity<>(ApiResponse.success(response, "Interview scheduled successfully"), HttpStatus.CREATED);
    }

    @GetMapping
    @Operation(summary = "List interviews for current user")
    public ResponseEntity<PagedResponse<InterviewResponse>> getInterviews(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            Pageable pageable
    ) {
        return ResponseEntity.ok(PagedResponse.from(interviewService.getRecruiterInterviews(userDetails.getId(), pageable)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get interview details")
    public ResponseEntity<ApiResponse<InterviewResponse>> getInterviewById(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id
    ) {
        InterviewResponse response = interviewService.getInterviewById(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('RECRUITER')")
    @Operation(summary = "Reschedule an interview")
    public ResponseEntity<ApiResponse<InterviewResponse>> reschedule(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id,
            @RequestBody UpdateInterviewRequest request
    ) {
        InterviewResponse response = interviewService.rescheduleInterview(userDetails.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Interview rescheduled successfully"));
    }

    @PatchMapping("/{id}/feedback")
    @PreAuthorize("hasRole('RECRUITER')")
    @Operation(summary = "Submit interview feedback and result (PASSED/FAILED)")
    public ResponseEntity<ApiResponse<InterviewResponse>> addFeedback(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id,
            @Valid @RequestBody InterviewFeedbackRequest request
    ) {
        InterviewResponse response = interviewService.addFeedback(userDetails.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Interview feedback submitted"));
    }
}
