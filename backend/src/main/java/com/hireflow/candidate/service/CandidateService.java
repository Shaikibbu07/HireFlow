package com.hireflow.candidate.service;

import com.hireflow.candidate.dto.CandidateProfileResponse;
import com.hireflow.candidate.dto.EducationRequest;
import com.hireflow.candidate.dto.EducationResponse;
import com.hireflow.candidate.dto.ExperienceRequest;
import com.hireflow.candidate.dto.ExperienceResponse;
import com.hireflow.candidate.dto.UpdateProfileRequest;

import java.util.Set;

public interface CandidateService {
    CandidateProfileResponse getProfileByUserId(Long userId);
    CandidateProfileResponse updateProfile(Long userId, UpdateProfileRequest request);
    EducationResponse addEducation(Long userId, EducationRequest request);
    EducationResponse updateEducation(Long userId, Long educationId, EducationRequest request);
    void deleteEducation(Long userId, Long educationId);
    ExperienceResponse addExperience(Long userId, ExperienceRequest request);
    ExperienceResponse updateExperience(Long userId, Long experienceId, ExperienceRequest request);
    void deleteExperience(Long userId, Long experienceId);
    CandidateProfileResponse updateSkills(Long userId, Set<String> skills);
}
