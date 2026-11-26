package com.hireflow.analytics.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RecruiterAnalytics {
    private long totalJobs;
    private long totalApplications;
    private long shortlistedCount;
    private long interviewsScheduled;
    private long hiredCount;
    private double hiringConversionRate;
    private Map<String, Long> applicationsByStatus;
}
