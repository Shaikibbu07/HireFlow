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

/**
 * Service orchestrating job applications, applicant pipelines, and status workflows.
 *
 * Core Business Rules:
 * 1. Candidates cannot apply to closed, draft, or expired jobs.
 * 2. Duplicate applications from the same candidate to the same job are strictly blocked.
 * 3. Only the recruiter who posted the job (or platform admins) can advance pipeline stages.
 * 4. Status progression is validated against the ApplicationStatus finite state machine.
 */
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

        // Validation Rule 1: Job must be published and actively accepting applicants
        if (job.getStatus() != JobStatus.OPEN) {
            throw new BadRequestException("Applications are only accepted for OPEN jobs");
        }

        // Validation Rule 2: Check deadline has not elapsed
        if (job.getDeadline() != null && job.getDeadline().isBefore(LocalDate.now())) {
            throw new BadRequestException("The application deadline for this position has passed");
        }

        // Validation Rule 3: Guard against duplicate submissions
        if (applicationRepository.existsByCandidateIdAndJobId(userId, jobId)) {
            throw new DuplicateResourceException("You have already submitted an application for this role");
        }

        // Validate attached resume ownership if one was provided
        Resume resume = null;
        if (request.getResumeId() != null) {
            resume = resumeRepository.findById(request.getResumeId())
                    .orElseThrow(() -> new ResourceNotFoundException("Resume", "id", request.getResumeId()));
            if (!resume.getCandidate().getId().equals(userId)) {
                throw new UnauthorizedAccessException("You are not authorized to use another candidate's resume");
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
        log.info("Candidate {} successfully applied for job {} (application id: {})", userId, jobId, saved.getId());

        // Notify the recruiter asynchronously so API response remains fast (<200ms)
        notificationService.createNotification(
                job.getRecruiter(),
                "New Applicant: " + job.getTitle(),
                candidate.getFullName() + " submitted an application for " + job.getTitle(),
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

        // Resource ownership check: Recruiters can only inspect applicants for their own jobs
        if (!job.getRecruiter().getId().equals(userId) && user.getRole() != Role.ADMIN) {
            throw new UnauthorizedAccessException("You do not have permission to view applicants for this job");
        }

        return applicationRepository.findByJobId(jobId, pageable).map(this::mapToResponse);
    }

    @Override
    public ApplicationResponse getApplicationById(Long userId, Long applicationId) {
        JobApplication application = getApplicationEntityById(applicationId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        // Access is restricted to the applicant, the job's recruiter, or a platform administrator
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

        // Ownership enforcement
        if (!application.getJob().getRecruiter().getId().equals(userId) && user.getRole() != Role.ADMIN) {
            throw new UnauthorizedAccessException("You do not have permission to update this applicant's status");
        }

        ApplicationStatus fromStatus = application.getStatus();
        ApplicationStatus toStatus = request.getStatus();

        // Enforce state transition rules
        if (!ApplicationStatus.isValidTransition(fromStatus, toStatus)) {
            throw new InvalidStateTransitionException(
                    String.format("Invalid pipeline transition: cannot move from %s to %s", fromStatus, toStatus)
            );
        }

        application.setStatus(toStatus);
        JobApplication saved = applicationRepository.save(application);
        log.info("Application {} transitioned from {} to {}", applicationId, fromStatus, toStatus);

        // Notify candidate of status update
        notificationService.createNotification(
                application.getCandidate(),
                "Application Status Updated",
                "Your application for " + application.getJob().getTitle() + " has been updated to: " + toStatus.name().replace('_', ' '),
                NotificationType.APPLICATION_STATUS_CHANGED
        );

        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public void withdrawApplication(Long userId, Long applicationId) {
        JobApplication application = getApplicationEntityById(applicationId);

        // Candidates can only withdraw their own applications
        if (!application.getCandidate().getId().equals(userId)) {
            throw new UnauthorizedAccessException("Not authorized to withdraw this application");
        }

        if (application.getStatus() == ApplicationStatus.HIRED || application.getStatus() == ApplicationStatus.REJECTED) {
            throw new BadRequestException("Cannot withdraw an application that has already reached terminal status (" + application.getStatus() + ")");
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
