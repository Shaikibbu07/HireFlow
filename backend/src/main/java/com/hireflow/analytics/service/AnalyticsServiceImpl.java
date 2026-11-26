package com.hireflow.analytics.service;

import com.hireflow.analytics.dto.AdminAnalytics;
import com.hireflow.analytics.dto.RecruiterAnalytics;
import com.hireflow.application.entity.ApplicationStatus;
import com.hireflow.application.repository.ApplicationRepository;
import com.hireflow.interview.repository.InterviewRepository;
import com.hireflow.job.entity.Job;
import com.hireflow.job.entity.JobStatus;
import com.hireflow.job.repository.JobRepository;
import com.hireflow.user.entity.Role;
import com.hireflow.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AnalyticsServiceImpl implements AnalyticsService {

    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final InterviewRepository interviewRepository;
    private final UserRepository userRepository;

    @Override
    public RecruiterAnalytics getRecruiterAnalytics(Long recruiterId) {
        long totalJobs = jobRepository.countByRecruiterId(recruiterId);
        long interviewsScheduled = interviewRepository.countByInterviewerId(recruiterId);

        var jobs = jobRepository.findByRecruiterId(recruiterId, Pageable.unpaged()).getContent();
        long totalApplications = 0;
        long shortlistedCount = 0;
        long hiredCount = 0;

        Map<String, Long> applicationsByStatus = new HashMap<>();
        for (ApplicationStatus status : ApplicationStatus.values()) {
            applicationsByStatus.put(status.name(), 0L);
        }

        for (Job job : jobs) {
            long jobApps = applicationRepository.countByJobId(job.getId());
            totalApplications += jobApps;

            for (ApplicationStatus status : ApplicationStatus.values()) {
                long count = applicationRepository.countByJobIdAndStatus(job.getId(), status);
                applicationsByStatus.put(status.name(), applicationsByStatus.get(status.name()) + count);
            }
        }

        shortlistedCount = applicationsByStatus.getOrDefault(ApplicationStatus.SHORTLISTED.name(), 0L);
        hiredCount = applicationsByStatus.getOrDefault(ApplicationStatus.HIRED.name(), 0L);

        double conversionRate = totalApplications > 0
                ? Math.round(((double) hiredCount / totalApplications * 100.0) * 10.0) / 10.0
                : 0.0;

        return RecruiterAnalytics.builder()
                .totalJobs(totalJobs)
                .totalApplications(totalApplications)
                .shortlistedCount(shortlistedCount)
                .interviewsScheduled(interviewsScheduled)
                .hiredCount(hiredCount)
                .hiringConversionRate(conversionRate)
                .applicationsByStatus(applicationsByStatus)
                .build();
    }

    @Override
    public AdminAnalytics getAdminAnalytics() {
        long totalUsers = userRepository.count();
        long totalCandidates = userRepository.findByRole(Role.CANDIDATE, Pageable.unpaged()).getTotalElements();
        long totalRecruiters = userRepository.findByRole(Role.RECRUITER, Pageable.unpaged()).getTotalElements();
        long totalJobs = jobRepository.count();
        long totalApplications = applicationRepository.count();

        Map<String, Long> jobsByStatus = new HashMap<>();
        for (JobStatus status : JobStatus.values()) {
            jobsByStatus.put(status.name(), jobRepository.countByStatus(status));
        }

        Map<String, Long> appsByStatus = new HashMap<>();
        for (ApplicationStatus status : ApplicationStatus.values()) {
            appsByStatus.put(status.name(), applicationRepository.countByStatus(status));
        }

        return AdminAnalytics.builder()
                .totalUsers(totalUsers)
                .totalCandidates(totalCandidates)
                .totalRecruiters(totalRecruiters)
                .totalJobs(totalJobs)
                .totalApplications(totalApplications)
                .jobsByStatus(jobsByStatus)
                .applicationsByStatus(appsByStatus)
                .build();
    }
}
