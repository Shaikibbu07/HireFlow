package com.hireflow.job.specification;

import com.hireflow.job.dto.JobSearchCriteria;
import com.hireflow.job.entity.Job;
import com.hireflow.job.entity.JobStatus;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;

public class JobSpecification {

    public static Specification<Job> buildSpecification(JobSearchCriteria criteria) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            // By default, public search only shows OPEN jobs
            predicates.add(cb.equal(root.get("status"), JobStatus.OPEN));

            if (criteria.getKeyword() != null && !criteria.getKeyword().isBlank()) {
                String search = "%" + criteria.getKeyword().toLowerCase() + "%";
                Predicate titleMatch = cb.like(cb.lower(root.get("title")), search);
                Predicate descMatch = cb.like(cb.lower(root.get("description")), search);
                predicates.add(cb.or(titleMatch, descMatch));
            }

            if (criteria.getLocation() != null && !criteria.getLocation().isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("location")), "%" + criteria.getLocation().toLowerCase() + "%"));
            }

            if (criteria.getEmploymentType() != null) {
                predicates.add(cb.equal(root.get("employmentType"), criteria.getEmploymentType()));
            }

            if (criteria.getExperienceLevel() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("experienceMin"), criteria.getExperienceLevel()));
            }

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
