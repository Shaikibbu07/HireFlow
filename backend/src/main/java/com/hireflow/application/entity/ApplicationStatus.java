package com.hireflow.application.entity;

import java.util.List;
import java.util.Map;

/**
 * State machine defining the candidate hiring pipeline.
 *
 * Enforcing explicit state transitions prevents illegal jumps (e.g. directly moving
 * from APPLIED to HIRED without screening or interview rounds).
 *
 * Pipeline Flow:
 * APPLIED -> UNDER_REVIEW -> SHORTLISTED -> INTERVIEW -> OFFERED -> HIRED
 *
 * Terminal states: HIRED, REJECTED, WITHDRAWN.
 */
public enum ApplicationStatus {
    APPLIED,
    UNDER_REVIEW,
    SHORTLISTED,
    INTERVIEW,
    OFFERED,
    HIRED,
    REJECTED,
    WITHDRAWN;

    // Transition table: maps each status to its permitted next states
    private static final Map<ApplicationStatus, List<ApplicationStatus>> VALID_TRANSITIONS = Map.of(
            // Initial application can be triaged, rejected immediately, or withdrawn by candidate
            APPLIED, List.of(UNDER_REVIEW, REJECTED, WITHDRAWN),

            // In review: recruiter evaluates CV & qualification match
            UNDER_REVIEW, List.of(SHORTLISTED, REJECTED, WITHDRAWN),

            // Shortlisted: candidate is queued for interview scheduling
            SHORTLISTED, List.of(INTERVIEW, REJECTED, WITHDRAWN),

            // Interview stage: candidate completes technical & behavioral loops
            INTERVIEW, List.of(OFFERED, REJECTED, WITHDRAWN),

            // Offer extended: pending candidate decision / contract sign-off
            OFFERED, List.of(HIRED, REJECTED, WITHDRAWN),

            // Terminal outcomes: no further transitions permitted
            REJECTED, List.of(),
            HIRED, List.of(),
            WITHDRAWN, List.of()
    );

    /**
     * Validates whether a state change from current status to target status is permitted.
     * Idempotent transitions (same state) are considered valid.
     */
    public static boolean isValidTransition(ApplicationStatus from, ApplicationStatus to) {
        if (from == to) {
            return true;
        }
        List<ApplicationStatus> allowed = VALID_TRANSITIONS.getOrDefault(from, List.of());
        return allowed.contains(to);
    }
}
