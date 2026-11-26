package com.hireflow.application.entity;

import java.util.List;
import java.util.Map;

public enum ApplicationStatus {
    APPLIED,
    UNDER_REVIEW,
    SHORTLISTED,
    INTERVIEW,
    OFFERED,
    HIRED,
    REJECTED,
    WITHDRAWN;

    private static final Map<ApplicationStatus, List<ApplicationStatus>> VALID_TRANSITIONS = Map.of(
            APPLIED, List.of(UNDER_REVIEW, REJECTED, WITHDRAWN),
            UNDER_REVIEW, List.of(SHORTLISTED, REJECTED, WITHDRAWN),
            SHORTLISTED, List.of(INTERVIEW, REJECTED, WITHDRAWN),
            INTERVIEW, List.of(OFFERED, REJECTED, WITHDRAWN),
            OFFERED, List.of(HIRED, REJECTED, WITHDRAWN),
            REJECTED, List.of(),
            HIRED, List.of(),
            WITHDRAWN, List.of()
    );

    public static boolean isValidTransition(ApplicationStatus from, ApplicationStatus to) {
        if (from == to) return true;
        List<ApplicationStatus> allowed = VALID_TRANSITIONS.getOrDefault(from, List.of());
        return allowed.contains(to);
    }
}
