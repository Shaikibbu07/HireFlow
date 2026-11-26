package com.hireflow.application.entity;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ApplicationStatusTest {

    @Test
    @DisplayName("Valid state transitions should be allowed")
    void testValidTransitions() {
        assertTrue(ApplicationStatus.isValidTransition(ApplicationStatus.APPLIED, ApplicationStatus.UNDER_REVIEW));
        assertTrue(ApplicationStatus.isValidTransition(ApplicationStatus.APPLIED, ApplicationStatus.REJECTED));
        assertTrue(ApplicationStatus.isValidTransition(ApplicationStatus.APPLIED, ApplicationStatus.WITHDRAWN));

        assertTrue(ApplicationStatus.isValidTransition(ApplicationStatus.UNDER_REVIEW, ApplicationStatus.SHORTLISTED));
        assertTrue(ApplicationStatus.isValidTransition(ApplicationStatus.SHORTLISTED, ApplicationStatus.INTERVIEW));
        assertTrue(ApplicationStatus.isValidTransition(ApplicationStatus.INTERVIEW, ApplicationStatus.OFFERED));
        assertTrue(ApplicationStatus.isValidTransition(ApplicationStatus.OFFERED, ApplicationStatus.HIRED));
    }

    @Test
    @DisplayName("Invalid state transitions should be rejected")
    void testInvalidTransitions() {
        // Direct APPLIED to HIRED is prohibited
        assertFalse(ApplicationStatus.isValidTransition(ApplicationStatus.APPLIED, ApplicationStatus.HIRED));
        // Direct APPLIED to OFFERED is prohibited
        assertFalse(ApplicationStatus.isValidTransition(ApplicationStatus.APPLIED, ApplicationStatus.OFFERED));
        // From TERMINAL states (HIRED, REJECTED, WITHDRAWN) no further transition is allowed
        assertFalse(ApplicationStatus.isValidTransition(ApplicationStatus.HIRED, ApplicationStatus.INTERVIEW));
        assertFalse(ApplicationStatus.isValidTransition(ApplicationStatus.REJECTED, ApplicationStatus.SHORTLISTED));
        assertFalse(ApplicationStatus.isValidTransition(ApplicationStatus.WITHDRAWN, ApplicationStatus.APPLIED));
    }
}
