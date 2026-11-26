package com.hireflow.admin.controller;

import com.hireflow.admin.service.AdminService;
import com.hireflow.common.response.ApiResponse;
import com.hireflow.common.response.PagedResponse;
import com.hireflow.job.dto.JobResponse;
import com.hireflow.user.dto.UserResponse;
import com.hireflow.user.entity.Role;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Admin", description = "Endpoints for platform administration and control")
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/users")
    @Operation(summary = "Get all users with optional role filtering (paginated)")
    public ResponseEntity<PagedResponse<UserResponse>> getUsers(
            @RequestParam(required = false) Role role,
            Pageable pageable
    ) {
        return ResponseEntity.ok(PagedResponse.from(adminService.getUsers(role, pageable)));
    }

    @PatchMapping("/users/{id}/deactivate")
    @Operation(summary = "Deactivate user account")
    public ResponseEntity<ApiResponse<Void>> deactivateUser(@PathVariable Long id) {
        adminService.deactivateUser(id);
        return ResponseEntity.ok(ApiResponse.success(null, "User deactivated"));
    }

    @PatchMapping("/users/{id}/activate")
    @Operation(summary = "Activate user account")
    public ResponseEntity<ApiResponse<Void>> activateUser(@PathVariable Long id) {
        adminService.activateUser(id);
        return ResponseEntity.ok(ApiResponse.success(null, "User activated"));
    }

    @GetMapping("/jobs")
    @Operation(summary = "List all platform jobs (paginated)")
    public ResponseEntity<PagedResponse<JobResponse>> getAllJobs(Pageable pageable) {
        return ResponseEntity.ok(PagedResponse.from(adminService.getAllJobs(pageable)));
    }

    @DeleteMapping("/jobs/{id}")
    @Operation(summary = "Force delete job posting")
    public ResponseEntity<ApiResponse<Void>> deleteJob(@PathVariable Long id) {
        adminService.forceDeleteJob(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Job deleted by admin"));
    }
}
