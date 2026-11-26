package com.hireflow.interview.dto;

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
public class UpdateInterviewRequest {
    private LocalDateTime scheduledAt;
    private InterviewType interviewType;
    private String meetingLink;
}
