package com.hireflow.candidate.controller;

import com.hireflow.auth.security.CustomUserDetails;
import com.hireflow.candidate.dto.CandidateProfileResponse;
import com.hireflow.candidate.dto.EducationRequest;
import com.hireflow.candidate.dto.EducationResponse;
import com.hireflow.candidate.dto.ExperienceRequest;
import com.hireflow.candidate.dto.ExperienceResponse;
import com.hireflow.candidate.dto.UpdateProfileRequest;
import com.hireflow.candidate.service.CandidateService;
import com.hireflow.common.response.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Set;

@RestController
@RequestMapping("/api/v1/candidate")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Candidate Profile", description = "Endpoints for managing candidate profiles, education, and experience")
public class CandidateController {

    private final CandidateService candidateService;

    @GetMapping("/profile")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Get candidate's own profile")
    public ResponseEntity<ApiResponse<CandidateProfileResponse>> getProfile(@AuthenticationPrincipal CustomUserDetails userDetails) {
        CandidateProfileResponse response = candidateService.getProfileByUserId(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Update candidate's own profile")
    public ResponseEntity<ApiResponse<CandidateProfileResponse>> updateProfile(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestBody UpdateProfileRequest request
    ) {
        CandidateProfileResponse response = candidateService.updateProfile(userDetails.getId(), request);
        return ResponseEntity.ok(ApiResponse.success(response, "Profile updated successfully"));
    }

    @PostMapping("/profile/education")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Add education entry")
    public ResponseEntity<ApiResponse<EducationResponse>> addEducation(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody EducationRequest request
    ) {
        EducationResponse response = candidateService.addEducation(userDetails.getId(), request);
        return new ResponseEntity<>(ApiResponse.success(response, "Education added successfully"), HttpStatus.CREATED);
    }

    @PutMapping("/profile/education/{id}")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Update education entry")
    public ResponseEntity<ApiResponse<EducationResponse>> updateEducation(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id,
            @Valid @RequestBody EducationRequest request
    ) {
        EducationResponse response = candidateService.updateEducation(userDetails.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Education updated successfully"));
    }

    @DeleteMapping("/profile/education/{id}")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Delete education entry")
    public ResponseEntity<ApiResponse<Void>> deleteEducation(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id
    ) {
        candidateService.deleteEducation(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.success(null, "Education deleted successfully"));
    }

    @PostMapping("/profile/experience")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Add experience entry")
    public ResponseEntity<ApiResponse<ExperienceResponse>> addExperience(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody ExperienceRequest request
    ) {
        ExperienceResponse response = candidateService.addExperience(userDetails.getId(), request);
        return new ResponseEntity<>(ApiResponse.success(response, "Experience added successfully"), HttpStatus.CREATED);
    }

    @PutMapping("/profile/experience/{id}")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Update experience entry")
    public ResponseEntity<ApiResponse<ExperienceResponse>> updateExperience(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id,
            @Valid @RequestBody ExperienceRequest request
    ) {
        ExperienceResponse response = candidateService.updateExperience(userDetails.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Experience updated successfully"));
    }

    @DeleteMapping("/profile/experience/{id}")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Delete experience entry")
    public ResponseEntity<ApiResponse<Void>> deleteExperience(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id
    ) {
        candidateService.deleteExperience(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.success(null, "Experience deleted successfully"));
    }

    @PutMapping("/profile/skills")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Update candidate skills")
    public ResponseEntity<ApiResponse<CandidateProfileResponse>> updateSkills(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestBody Set<String> skills
    ) {
        CandidateProfileResponse response = candidateService.updateSkills(userDetails.getId(), skills);
        return ResponseEntity.ok(ApiResponse.success(response, "Skills updated successfully"));
    }
}
