package com.hireflow.analytics.service;

import com.hireflow.analytics.dto.AdminAnalytics;
import com.hireflow.analytics.dto.RecruiterAnalytics;

public interface AnalyticsService {
    RecruiterAnalytics getRecruiterAnalytics(Long recruiterId);
    AdminAnalytics getAdminAnalytics();
}
