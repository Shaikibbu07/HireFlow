package com.hireflow.job.specification;

import com.hireflow.job.dto.JobSearchCriteria;
import com.hireflow.job.entity.Job;
import com.hireflow.job.entity.JobStatus;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;

/**
 * Dynamic query specification builder using JPA Criteria API.
 *
 * Using specifications guarantees type safety, parameterized queries (preventing SQL injection),
 * and dynamic composition of multi-faceted search filters (keyword, location, salary, experience).
 */
public class JobSpecification {

    public static Specification<Job> buildSpecification(JobSearchCriteria criteria) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            // Rule: Public discovery only returns actively OPEN postings
            predicates.add(cb.equal(root.get("status"), JobStatus.OPEN));

            // Case-insensitive substring search matching title or description
            if (criteria.getKeyword() != null && !criteria.getKeyword().isBlank()) {
                String searchPattern = "%" + criteria.getKeyword().trim().toLowerCase() + "%";
                Predicate titleMatch = cb.like(cb.lower(root.get("title")), searchPattern);
                Predicate descMatch = cb.like(cb.lower(root.get("description")), searchPattern);
                predicates.add(cb.or(titleMatch, descMatch));
            }

            // Location filter
            if (criteria.getLocation() != null && !criteria.getLocation().isBlank()) {
                String locPattern = "%" + criteria.getLocation().trim().toLowerCase() + "%";
                predicates.add(cb.like(cb.lower(root.get("location")), locPattern));
            }

            // Employment type filter (FULL_TIME, REMOTE, etc.)
            if (criteria.getEmploymentType() != null) {
                predicates.add(cb.equal(root.get("employmentType"), criteria.getEmploymentType()));
            }

            // Experience level check
            if (criteria.getExperienceLevel() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("experienceMin"), criteria.getExperienceLevel()));
            }

            // Salary bounds
            if (criteria.getMinSalary() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("salaryMax"), criteria.getMinSalary()));
            }
            if (criteria.getMaxSalary() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("salaryMin"), criteria.getMaxSalary()));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
