package com.hireflow.admin.service;

import com.hireflow.job.dto.JobResponse;
import com.hireflow.job.service.JobService;
import com.hireflow.user.dto.UserResponse;
import com.hireflow.user.entity.Role;
import com.hireflow.user.repository.UserRepository;
import com.hireflow.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final UserService userService;
    private final UserRepository userRepository;
    private final JobService jobService;

    @Override
    public Page<UserResponse> getUsers(Role role, Pageable pageable) {
        if (role != null) {
            return userRepository.findByRole(role, pageable).map(user -> UserResponse.builder()
                    .id(user.getId())
                    .fullName(user.getFullName())
                    .email(user.getEmail())
                    .role(user.getRole())
                    .isActive(user.isActive())
                    .createdAt(user.getCreatedAt())
                    .build());
        }
        return userService.getAllUsers(pageable);
    }

    @Override
    public void deactivateUser(Long userId) {
        userService.deactivateUser(userId);
    }

    @Override
    public void activateUser(Long userId) {
        userService.activateUser(userId);
    }

    @Override
    public Page<JobResponse> getAllJobs(Pageable pageable) {
        return jobService.getAllJobsAdmin(pageable);
    }

    @Override
    public void forceDeleteJob(Long jobId) {
        // Admin can delete any job regardless of status
        var job = jobService.getJobEntityById(jobId);
        jobService.deleteJob(job.getRecruiter().getId(), jobId);
    }
}
