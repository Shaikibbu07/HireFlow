package com.hireflow.application.service;

import com.hireflow.application.dto.ApplicationResponse;
import com.hireflow.application.dto.ApplyRequest;
import com.hireflow.application.dto.UpdateApplicationStatusRequest;
import com.hireflow.application.entity.ApplicationStatus;
import com.hireflow.application.entity.JobApplication;
import com.hireflow.application.repository.ApplicationRepository;
import com.hireflow.common.exception.BadRequestException;
import com.hireflow.common.exception.DuplicateResourceException;
import com.hireflow.common.exception.InvalidStateTransitionException;
import com.hireflow.common.exception.ResourceNotFoundException;
import com.hireflow.common.exception.UnauthorizedAccessException;
import com.hireflow.job.entity.Job;
import com.hireflow.job.entity.JobStatus;
import com.hireflow.job.repository.JobRepository;
import com.hireflow.notification.entity.NotificationType;
import com.hireflow.notification.service.NotificationService;
import com.hireflow.resume.entity.Resume;
import com.hireflow.resume.repository.ResumeRepository;
import com.hireflow.user.entity.Role;
import com.hireflow.user.entity.User;
import com.hireflow.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Slf4j
@Service
@RequiredArgsConstructor
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final ResumeRepository resumeRepository;
    private final NotificationService notificationService;

    @Override
    @Transactional
    public ApplicationResponse apply(Long userId, Long jobId, ApplyRequest request) {
        User candidate = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", jobId));

        if (job.getStatus() != JobStatus.OPEN) {
            throw new BadRequestException("Applications are only accepted for OPEN jobs");
        }

        if (job.getDeadline() != null && job.getDeadline().isBefore(LocalDate.now())) {
            throw new BadRequestException("Application deadline has passed");
        }

        if (applicationRepository.existsByCandidateIdAndJobId(userId, jobId)) {
            throw new DuplicateResourceException("You have already applied for this job");
        }

        Resume resume = null;
        if (request.getResumeId() != null) {
            resume = resumeRepository.findById(request.getResumeId())
                    .orElseThrow(() -> new ResourceNotFoundException("Resume", "id", request.getResumeId()));
            if (!resume.getCandidate().getId().equals(userId)) {
                throw new UnauthorizedAccessException("Not authorized to use this resume");
            }
        }

        JobApplication application = JobApplication.builder()
                .candidate(candidate)
                .job(job)
                .resume(resume)
                .coverLetter(request.getCoverLetter())
                .status(ApplicationStatus.APPLIED)
                .build();

        JobApplication saved = applicationRepository.save(application);
        log.info("Candidate {} applied for job {}", userId, jobId);

        // Notify recruiter
        notificationService.createNotification(
                job.getRecruiter(),
                "New Application Received",
                candidate.getFullName() + " applied for " + job.getTitle(),
                NotificationType.APPLICATION_RECEIVED
        );

        return mapToResponse(saved);
    }

    @Override
    public Page<ApplicationResponse> getMyApplications(Long userId, Pageable pageable) {
        return applicationRepository.findByCandidateId(userId, pageable).map(this::mapToResponse);
    }

    @Override
    public Page<ApplicationResponse> getJobApplications(Long userId, Long jobId, Pageable pageable) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", jobId));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        if (!job.getRecruiter().getId().equals(userId) && user.getRole() != Role.ADMIN) {
            throw new UnauthorizedAccessException("Not authorized to view applicants for this job");
        }

        return applicationRepository.findByJobId(jobId, pageable).map(this::mapToResponse);
    }

    @Override
    public ApplicationResponse getApplicationById(Long userId, Long applicationId) {
        JobApplication application = getApplicationEntityById(applicationId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        boolean isCandidate = application.getCandidate().getId().equals(userId);
        boolean isRecruiter = application.getJob().getRecruiter().getId().equals(userId);
        boolean isAdmin = user.getRole() == Role.ADMIN;

        if (!isCandidate && !isRecruiter && !isAdmin) {
            throw new UnauthorizedAccessException("Not authorized to view this application");
        }

        return mapToResponse(application);
    }

    @Override
    public JobApplication getApplicationEntityById(Long applicationId) {
        return applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application", "id", applicationId));
    }

    @Override
    @Transactional
    public ApplicationResponse updateStatus(Long userId, Long applicationId, UpdateApplicationStatusRequest request) {
        JobApplication application = getApplicationEntityById(applicationId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        if (!application.getJob().getRecruiter().getId().equals(userId) && user.getRole() != Role.ADMIN) {
            throw new UnauthorizedAccessException("Not authorized to update application status");
        }

        ApplicationStatus fromStatus = application.getStatus();
        ApplicationStatus toStatus = request.getStatus();

        if (!ApplicationStatus.isValidTransition(fromStatus, toStatus)) {
            throw new InvalidStateTransitionException(
                    "Invalid status transition from " + fromStatus + " to " + toStatus
            );
        }

        application.setStatus(toStatus);
        JobApplication saved = applicationRepository.save(application);
        log.info("Application {} transitioned from {} to {}", applicationId, fromStatus, toStatus);

        // Notify candidate
        notificationService.createNotification(
                application.getCandidate(),
                "Application Status Update",
                "Your application for " + application.getJob().getTitle() + " is now " + toStatus,
                NotificationType.APPLICATION_STATUS_CHANGED
        );

        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public void withdrawApplication(Long userId, Long applicationId) {
        JobApplication application = getApplicationEntityById(applicationId);

        if (!application.getCandidate().getId().equals(userId)) {
            throw new UnauthorizedAccessException("Not authorized to withdraw this application");
        }

        if (application.getStatus() == ApplicationStatus.HIRED || application.getStatus() == ApplicationStatus.REJECTED) {
            throw new BadRequestException("Cannot withdraw an application that is already " + application.getStatus());
        }

        application.setStatus(ApplicationStatus.WITHDRAWN);
        applicationRepository.save(application);
        log.info("Application {} withdrawn by candidate {}", applicationId, userId);
    }

    private ApplicationResponse mapToResponse(JobApplication a) {
        return ApplicationResponse.builder()
                .id(a.getId())
                .candidateId(a.getCandidate().getId())
                .candidateName(a.getCandidate().getFullName())
                .candidateEmail(a.getCandidate().getEmail())
                .jobId(a.getJob().getId())
                .jobTitle(a.getJob().getTitle())
                .companyName(a.getJob().getCompany() != null ? a.getJob().getCompany().getName() : null)
                .resumeId(a.getResume() != null ? a.getResume().getId() : null)
                .resumeFileName(a.getResume() != null ? a.getResume().getFileName() : null)
                .coverLetter(a.getCoverLetter())
                .status(a.getStatus())
                .appliedAt(a.getAppliedAt())
                .updatedAt(a.getUpdatedAt())
                .build();
    }
}
