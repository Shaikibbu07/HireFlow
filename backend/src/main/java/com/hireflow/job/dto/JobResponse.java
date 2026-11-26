package com.hireflow.job.dto;

import com.hireflow.job.entity.EmploymentType;
import com.hireflow.job.entity.JobStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Set;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JobResponse {
    private Long id;
    private String title;
    private String description;
    private String location;
    private EmploymentType employmentType;
    private Integer experienceMin;
    private Integer experienceMax;
    private BigDecimal salaryMin;
    private BigDecimal salaryMax;
    private JobStatus status;
    private LocalDate deadline;
    private Set<String> requiredSkills;
    private Long recruiterId;
    private String recruiterName;
    private Long companyId;
    private String companyName;
    private String companyLogoUrl;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
