package com.hireflow.interview.service;

import com.hireflow.interview.dto.InterviewFeedbackRequest;
import com.hireflow.interview.dto.InterviewResponse;
import com.hireflow.interview.dto.ScheduleInterviewRequest;
import com.hireflow.interview.dto.UpdateInterviewRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface InterviewService {
    InterviewResponse scheduleInterview(Long userId, ScheduleInterviewRequest request);
    InterviewResponse rescheduleInterview(Long userId, Long interviewId, UpdateInterviewRequest request);
    InterviewResponse addFeedback(Long userId, Long interviewId, InterviewFeedbackRequest request);
    Page<InterviewResponse> getRecruiterInterviews(Long userId, Pageable pageable);
    InterviewResponse getInterviewById(Long userId, Long interviewId);
}
