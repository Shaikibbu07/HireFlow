package com.hireflow.resume.controller;

import com.hireflow.auth.security.CustomUserDetails;
import com.hireflow.common.response.ApiResponse;
import com.hireflow.resume.dto.ResumeResponse;
import com.hireflow.resume.entity.Resume;
import com.hireflow.resume.service.ResumeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/v1/resumes")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Resumes", description = "Endpoints for resume upload, retrieval, and download")
public class ResumeController {

    private final ResumeService resumeService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Upload candidate resume (PDF/DOC/DOCX up to 5MB)")
    public ResponseEntity<ApiResponse<ResumeResponse>> uploadResume(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam("file") MultipartFile file
    ) {
        ResumeResponse response = resumeService.uploadResume(userDetails.getId(), file);
        return new ResponseEntity<>(ApiResponse.success(response, "Resume uploaded successfully"), HttpStatus.CREATED);
    }

    @GetMapping
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "List all resumes uploaded by candidate")
    public ResponseEntity<ApiResponse<List<ResumeResponse>>> getMyResumes(
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {
        List<ResumeResponse> responses = resumeService.getUserResumes(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.success(responses));
    }

    @GetMapping("/{id}/download")
    @Operation(summary = "Download resume file")
    public ResponseEntity<Resource> downloadResume(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id
    ) {
        Resume resume = resumeService.getResumeEntityById(id);
        Resource resource = resumeService.downloadResume(id, userDetails.getId());

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(resume.getFileType() != null ? resume.getFileType() : "application/octet-stream"))
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + resume.getFileName() + "\"")
                .body(resource);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Delete resume")
    public ResponseEntity<ApiResponse<Void>> deleteResume(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id
    ) {
        resumeService.deleteResume(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.success(null, "Resume deleted successfully"));
    }
}
