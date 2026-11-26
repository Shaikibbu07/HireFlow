package com.hireflow.interview.dto;

import com.hireflow.interview.entity.InterviewResult;
import com.hireflow.interview.entity.InterviewType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InterviewResponse {
    private Long id;
    private Long applicationId;
    private String candidateName;
    private String candidateEmail;
    private String jobTitle;
    private String companyName;
    private LocalDateTime scheduledAt;
    private InterviewType interviewType;
    private String meetingLink;
    private Long interviewerId;
    private String interviewerName;
    private String feedback;
    private InterviewResult result;
    private LocalDateTime createdAt;
}
