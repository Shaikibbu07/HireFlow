package com.hireflow.interview.dto;

import com.hireflow.interview.entity.InterviewResult;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InterviewFeedbackRequest {
    private String feedback;

    @NotNull(message = "Interview result is required")
    private InterviewResult result;
}
