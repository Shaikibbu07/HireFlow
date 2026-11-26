package com.hireflow.job.service;

import com.hireflow.common.exception.BadRequestException;
import com.hireflow.common.exception.InvalidStateTransitionException;
import com.hireflow.common.exception.ResourceNotFoundException;
import com.hireflow.common.exception.UnauthorizedAccessException;
import com.hireflow.company.entity.Company;
import com.hireflow.company.repository.CompanyRepository;
import com.hireflow.job.dto.CreateJobRequest;
import com.hireflow.job.dto.JobResponse;
import com.hireflow.job.dto.JobSearchCriteria;
import com.hireflow.job.dto.UpdateJobRequest;
import com.hireflow.job.dto.UpdateJobStatusRequest;
import com.hireflow.job.entity.Job;
import com.hireflow.job.entity.JobStatus;
import com.hireflow.job.repository.JobRepository;
import com.hireflow.job.specification.JobSpecification;
import com.hireflow.user.entity.Role;
import com.hireflow.user.entity.User;
import com.hireflow.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class JobServiceImpl implements JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;

    @Override
    @Transactional
    public JobResponse createJob(Long userId, CreateJobRequest request) {
        User recruiter = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Company company = null;
        if (request.getCompanyId() != null) {
            company = companyRepository.findById(request.getCompanyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Company", "id", request.getCompanyId()));
        }

        Job job = Job.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .location(request.getLocation())
                .employmentType(request.getEmploymentType())
                .experienceMin(request.getExperienceMin())
                .experienceMax(request.getExperienceMax())
                .salaryMin(request.getSalaryMin())
                .salaryMax(request.getSalaryMax())
                .deadline(request.getDeadline())
                .requiredSkills(request.getRequiredSkills())
                .status(JobStatus.DRAFT)
                .recruiter(recruiter)
                .company(company)
                .build();

        Job saved = jobRepository.save(job);
        log.info("Created job {} as DRAFT by recruiter {}", saved.getId(), userId);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public JobResponse updateJob(Long userId, Long jobId, UpdateJobRequest request) {
        Job job = getJobEntityById(jobId);
        checkRecruiterOwnership(job, userId);

        if (request.getTitle() != null) job.setTitle(request.getTitle());
        if (request.getDescription() != null) job.setDescription(request.getDescription());
        if (request.getLocation() != null) job.setLocation(request.getLocation());
        if (request.getEmploymentType() != null) job.setEmploymentType(request.getEmploymentType());
        if (request.getExperienceMin() != null) job.setExperienceMin(request.getExperienceMin());
        if (request.getExperienceMax() != null) job.setExperienceMax(request.getExperienceMax());
        if (request.getSalaryMin() != null) job.setSalaryMin(request.getSalaryMin());
        if (request.getSalaryMax() != null) job.setSalaryMax(request.getSalaryMax());
        if (request.getDeadline() != null) job.setDeadline(request.getDeadline());
        if (request.getRequiredSkills() != null) job.setRequiredSkills(request.getRequiredSkills());
        if (request.getCompanyId() != null) {
            Company company = companyRepository.findById(request.getCompanyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Company", "id", request.getCompanyId()));
            job.setCompany(company);
        }

        Job saved = jobRepository.save(job);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public JobResponse updateJobStatus(Long userId, Long jobId, UpdateJobStatusRequest request) {
        Job job = getJobEntityById(jobId);
        checkRecruiterOwnership(job, userId);

        JobStatus currentStatus = job.getStatus();
        JobStatus newStatus = request.getStatus();

        if (currentStatus == newStatus) {
            return mapToResponse(job);
        }

        // Allowed transitions: DRAFT -> OPEN, OPEN -> CLOSED, CLOSED -> OPEN
        if (currentStatus == JobStatus.DRAFT && newStatus != JobStatus.OPEN) {
            throw new InvalidStateTransitionException("Draft jobs can only be transitioned to OPEN");
        }

        job.setStatus(newStatus);
        Job saved = jobRepository.save(job);
        log.info("Job {} status changed from {} to {}", jobId, currentStatus, newStatus);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public void deleteJob(Long userId, Long jobId) {
        Job job = getJobEntityById(jobId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        if (!job.getRecruiter().getId().equals(userId) && user.getRole() != Role.ADMIN) {
            throw new UnauthorizedAccessException("Not authorized to delete this job");
        }

        if (job.getStatus() != JobStatus.DRAFT && user.getRole() != Role.ADMIN) {
            throw new BadRequestException("Only DRAFT jobs can be deleted by recruiters");
        }

        jobRepository.delete(job);
        log.info("Deleted job {}", jobId);
    }

    @Override
    public JobResponse getJobById(Long id) {
        return mapToResponse(getJobEntityById(id));
    }

    @Override
    public Job getJobEntityById(Long id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", id));
    }

    @Override
    public Page<JobResponse> searchJobs(JobSearchCriteria criteria, Pageable pageable) {
        return jobRepository.findAll(JobSpecification.buildSpecification(criteria), pageable)
                .map(this::mapToResponse);
    }

    @Override
    public Page<JobResponse> getRecruiterJobs(Long userId, Pageable pageable) {
        return jobRepository.findByRecruiterId(userId, pageable).map(this::mapToResponse);
    }

    @Override
    public Page<JobResponse> getAllJobsAdmin(Pageable pageable) {
        return jobRepository.findAll(pageable).map(this::mapToResponse);
    }

    private void checkRecruiterOwnership(Job job, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        if (!job.getRecruiter().getId().equals(userId) && user.getRole() != Role.ADMIN) {
            throw new UnauthorizedAccessException("Not authorized to manage this job");
        }
    }

    private JobResponse mapToResponse(Job j) {
        return JobResponse.builder()
                .id(j.getId())
                .title(j.getTitle())
                .description(j.getDescription())
                .location(j.getLocation())
                .employmentType(j.getEmploymentType())
                .experienceMin(j.getExperienceMin())
                .experienceMax(j.getExperienceMax())
                .salaryMin(j.getSalaryMin())
                .salaryMax(j.getSalaryMax())
                .status(j.getStatus())
                .deadline(j.getDeadline())
                .requiredSkills(j.getRequiredSkills())
                .recruiterId(j.getRecruiter() != null ? j.getRecruiter().getId() : null)
                .recruiterName(j.getRecruiter() != null ? j.getRecruiter().getFullName() : null)
                .companyId(j.getCompany() != null ? j.getCompany().getId() : null)
                .companyName(j.getCompany() != null ? j.getCompany().getName() : null)
                .companyLogoUrl(j.getCompany() != null ? j.getCompany().getLogoUrl() : null)
                .createdAt(j.getCreatedAt())
                .updatedAt(j.getUpdatedAt())
                .build();
    }
}
