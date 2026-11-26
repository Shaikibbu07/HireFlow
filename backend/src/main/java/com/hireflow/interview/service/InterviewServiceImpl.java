package com.hireflow.interview.service;

import com.hireflow.application.entity.ApplicationStatus;
import com.hireflow.application.entity.JobApplication;
import com.hireflow.application.repository.ApplicationRepository;
import com.hireflow.common.exception.BadRequestException;
import com.hireflow.common.exception.ResourceNotFoundException;
import com.hireflow.common.exception.UnauthorizedAccessException;
import com.hireflow.interview.dto.InterviewFeedbackRequest;
import com.hireflow.interview.dto.InterviewResponse;
import com.hireflow.interview.dto.ScheduleInterviewRequest;
import com.hireflow.interview.dto.UpdateInterviewRequest;
import com.hireflow.interview.entity.Interview;
import com.hireflow.interview.entity.InterviewResult;
import com.hireflow.interview.repository.InterviewRepository;
import com.hireflow.notification.entity.NotificationType;
import com.hireflow.notification.service.NotificationService;
import com.hireflow.user.entity.User;
import com.hireflow.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class InterviewServiceImpl implements InterviewService {

    private final InterviewRepository interviewRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    @Override
    @Transactional
    public InterviewResponse scheduleInterview(Long userId, ScheduleInterviewRequest request) {
        JobApplication application = applicationRepository.findById(request.getApplicationId())
                .orElseThrow(() -> new ResourceNotFoundException("Application", "id", request.getApplicationId()));

        User interviewer = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        if (!application.getJob().getRecruiter().getId().equals(userId)) {
            throw new UnauthorizedAccessException("Not authorized to schedule interview for this job");
        }

        if (application.getStatus() != ApplicationStatus.SHORTLISTED && application.getStatus() != ApplicationStatus.INTERVIEW) {
            throw new BadRequestException("Interview can only be scheduled for SHORTLISTED applications");
        }

        Interview interview = Interview.builder()
                .application(application)
                .scheduledAt(request.getScheduledAt())
                .interviewType(request.getInterviewType())
                .meetingLink(request.getMeetingLink())
                .interviewer(interviewer)
                .result(InterviewResult.PENDING)
                .build();

        Interview saved = interviewRepository.save(interview);

        // Update application status to INTERVIEW
        application.setStatus(ApplicationStatus.INTERVIEW);
        applicationRepository.save(application);

        // Notify candidate
        notificationService.createNotification(
                application.getCandidate(),
                "Interview Scheduled",
                "Your " + request.getInterviewType() + " interview for " + application.getJob().getTitle() + " has been scheduled for " + request.getScheduledAt(),
                NotificationType.INTERVIEW_SCHEDULED
        );

        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public InterviewResponse rescheduleInterview(Long userId, Long interviewId, UpdateInterviewRequest request) {
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Interview", "id", interviewId));

        if (!interview.getInterviewer().getId().equals(userId)) {
            throw new UnauthorizedAccessException("Not authorized to reschedule this interview");
        }

        if (request.getScheduledAt() != null) interview.setScheduledAt(request.getScheduledAt());
        if (request.getInterviewType() != null) interview.setInterviewType(request.getInterviewType());
        if (request.getMeetingLink() != null) interview.setMeetingLink(request.getMeetingLink());

        Interview saved = interviewRepository.save(interview);

        // Notify candidate
        notificationService.createNotification(
                interview.getApplication().getCandidate(),
                "Interview Rescheduled",
                "Your interview for " + interview.getApplication().getJob().getTitle() + " has been rescheduled to " + saved.getScheduledAt(),
                NotificationType.INTERVIEW_RESCHEDULED
        );

        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public InterviewResponse addFeedback(Long userId, Long interviewId, InterviewFeedbackRequest request) {
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Interview", "id", interviewId));

        if (!interview.getInterviewer().getId().equals(userId)) {
            throw new UnauthorizedAccessException("Not authorized to add feedback to this interview");
        }

        interview.setFeedback(request.getFeedback());
        interview.setResult(request.getResult());

        Interview saved = interviewRepository.save(interview);
        return mapToResponse(saved);
    }

    @Override
    public Page<InterviewResponse> getRecruiterInterviews(Long userId, Pageable pageable) {
        return interviewRepository.findByInterviewerId(userId, pageable).map(this::mapToResponse);
    }

    @Override
    public InterviewResponse getInterviewById(Long userId, Long interviewId) {
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Interview", "id", interviewId));

        boolean isInterviewer = interview.getInterviewer().getId().equals(userId);
        boolean isCandidate = interview.getApplication().getCandidate().getId().equals(userId);

        if (!isInterviewer && !isCandidate) {
            throw new UnauthorizedAccessException("Not authorized to view this interview");
        }

        return mapToResponse(interview);
    }

    private InterviewResponse mapToResponse(Interview i) {
        return InterviewResponse.builder()
                .id(i.getId())
                .applicationId(i.getApplication().getId())
                .candidateName(i.getApplication().getCandidate().getFullName())
                .candidateEmail(i.getApplication().getCandidate().getEmail())
                .jobTitle(i.getApplication().getJob().getTitle())
                .companyName(i.getApplication().getJob().getCompany() != null ? i.getApplication().getJob().getCompany().getName() : null)
                .scheduledAt(i.getScheduledAt())
                .interviewType(i.getInterviewType())
                .meetingLink(i.getMeetingLink())
                .interviewerId(i.getInterviewer().getId())
                .interviewerName(i.getInterviewer().getFullName())
                .feedback(i.getFeedback())
                .result(i.getResult())
                .createdAt(i.getCreatedAt())
                .build();
    }
}
