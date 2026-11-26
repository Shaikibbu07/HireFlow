package com.hireflow.job.dto;

import com.hireflow.job.entity.EmploymentType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Set;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JobSearchCriteria {
    private String keyword;
    private String location;
    private EmploymentType employmentType;
    private Integer experienceLevel;
    private BigDecimal minSalary;
    private BigDecimal maxSalary;
    private Set<String> skills;
}
