package com.hireflow.analytics.controller;

import com.hireflow.analytics.dto.AdminAnalytics;
import com.hireflow.analytics.dto.RecruiterAnalytics;
import com.hireflow.analytics.service.AnalyticsService;
import com.hireflow.auth.security.CustomUserDetails;
import com.hireflow.common.response.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/analytics")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Analytics", description = "Endpoints for recruiter and platform administration analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/recruiter")
    @PreAuthorize("hasRole('RECRUITER')")
    @Operation(summary = "Get recruiter performance and pipeline analytics")
    public ResponseEntity<ApiResponse<RecruiterAnalytics>> getRecruiterAnalytics(
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {
        RecruiterAnalytics analytics = analyticsService.getRecruiterAnalytics(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.success(analytics));
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get platform-wide administrator analytics")
    public ResponseEntity<ApiResponse<AdminAnalytics>> getAdminAnalytics() {
        AdminAnalytics analytics = analyticsService.getAdminAnalytics();
        return ResponseEntity.ok(ApiResponse.success(analytics));
    }
}
