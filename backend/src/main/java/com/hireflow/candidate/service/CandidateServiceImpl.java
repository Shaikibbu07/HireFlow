package com.hireflow.candidate.service;

import com.hireflow.candidate.dto.CandidateProfileResponse;
import com.hireflow.candidate.dto.EducationRequest;
import com.hireflow.candidate.dto.EducationResponse;
import com.hireflow.candidate.dto.ExperienceRequest;
import com.hireflow.candidate.dto.ExperienceResponse;
import com.hireflow.candidate.dto.UpdateProfileRequest;
import com.hireflow.candidate.entity.CandidateProfile;
import com.hireflow.candidate.entity.Education;
import com.hireflow.candidate.entity.Experience;
import com.hireflow.candidate.repository.CandidateProfileRepository;
import com.hireflow.candidate.repository.EducationRepository;
import com.hireflow.candidate.repository.ExperienceRepository;
import com.hireflow.common.exception.ResourceNotFoundException;
import com.hireflow.common.exception.UnauthorizedAccessException;
import com.hireflow.user.entity.User;
import com.hireflow.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class CandidateServiceImpl implements CandidateService {

    private final CandidateProfileRepository profileRepository;
    private final EducationRepository educationRepository;
    private final ExperienceRepository experienceRepository;
    private final UserRepository userRepository;

    @Override
    public CandidateProfileResponse getProfileByUserId(Long userId) {
        CandidateProfile profile = getOrCreateProfile(userId);
        return mapToProfileResponse(profile);
    }

    @Override
    @Transactional
    public CandidateProfileResponse updateProfile(Long userId, UpdateProfileRequest request) {
        CandidateProfile profile = getOrCreateProfile(userId);
        if (request.getHeadline() != null) profile.setHeadline(request.getHeadline());
        if (request.getSummary() != null) profile.setSummary(request.getSummary());
        if (request.getPhone() != null) profile.setPhone(request.getPhone());
        if (request.getLocation() != null) profile.setLocation(request.getLocation());
        if (request.getLinkedinUrl() != null) profile.setLinkedinUrl(request.getLinkedinUrl());
        if (request.getPortfolioUrl() != null) profile.setPortfolioUrl(request.getPortfolioUrl());
        if (request.getSkills() != null) profile.setSkills(request.getSkills());

        CandidateProfile saved = profileRepository.save(profile);
        return mapToProfileResponse(saved);
    }

    @Override
    @Transactional
    public EducationResponse addEducation(Long userId, EducationRequest request) {
        CandidateProfile profile = getOrCreateProfile(userId);
        Education education = Education.builder()
                .candidateProfile(profile)
                .institution(request.getInstitution())
                .degree(request.getDegree())
                .fieldOfStudy(request.getFieldOfStudy())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .grade(request.getGrade())
                .build();
        Education saved = educationRepository.save(education);
        return mapToEducationResponse(saved);
    }

    @Override
    @Transactional
    public EducationResponse updateEducation(Long userId, Long educationId, EducationRequest request) {
        CandidateProfile profile = getOrCreateProfile(userId);
        Education education = educationRepository.findById(educationId)
                .orElseThrow(() -> new ResourceNotFoundException("Education", "id", educationId));

        if (!education.getCandidateProfile().getId().equals(profile.getId())) {
            throw new UnauthorizedAccessException("Not authorized to update this education entry");
        }

        education.setInstitution(request.getInstitution());
        education.setDegree(request.getDegree());
        education.setFieldOfStudy(request.getFieldOfStudy());
        education.setStartDate(request.getStartDate());
        education.setEndDate(request.getEndDate());
        education.setGrade(request.getGrade());

        Education saved = educationRepository.save(education);
        return mapToEducationResponse(saved);
    }

    @Override
    @Transactional
    public void deleteEducation(Long userId, Long educationId) {
        CandidateProfile profile = getOrCreateProfile(userId);
        Education education = educationRepository.findById(educationId)
                .orElseThrow(() -> new ResourceNotFoundException("Education", "id", educationId));

        if (!education.getCandidateProfile().getId().equals(profile.getId())) {
            throw new UnauthorizedAccessException("Not authorized to delete this education entry");
        }

        educationRepository.delete(education);
    }

    @Override
    @Transactional
    public ExperienceResponse addExperience(Long userId, ExperienceRequest request) {
        CandidateProfile profile = getOrCreateProfile(userId);
        Experience experience = Experience.builder()
                .candidateProfile(profile)
                .companyName(request.getCompanyName())
                .title(request.getTitle())
                .location(request.getLocation())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .description(request.getDescription())
                .isCurrent(request.isCurrent())
                .build();
        Experience saved = experienceRepository.save(experience);
        return mapToExperienceResponse(saved);
    }

    @Override
    @Transactional
    public ExperienceResponse updateExperience(Long userId, Long experienceId, ExperienceRequest request) {
        CandidateProfile profile = getOrCreateProfile(userId);
        Experience experience = experienceRepository.findById(experienceId)
                .orElseThrow(() -> new ResourceNotFoundException("Experience", "id", experienceId));

        if (!experience.getCandidateProfile().getId().equals(profile.getId())) {
            throw new UnauthorizedAccessException("Not authorized to update this experience entry");
        }

        experience.setCompanyName(request.getCompanyName());
        experience.setTitle(request.getTitle());
        experience.setLocation(request.getLocation());
        experience.setStartDate(request.getStartDate());
        experience.setEndDate(request.getEndDate());
        experience.setDescription(request.getDescription());
        experience.setCurrent(request.isCurrent());

        Experience saved = experienceRepository.save(experience);
        return mapToExperienceResponse(saved);
    }

    @Override
    @Transactional
    public void deleteExperience(Long userId, Long experienceId) {
        CandidateProfile profile = getOrCreateProfile(userId);
        Experience experience = experienceRepository.findById(experienceId)
                .orElseThrow(() -> new ResourceNotFoundException("Experience", "id", experienceId));

        if (!experience.getCandidateProfile().getId().equals(profile.getId())) {
            throw new UnauthorizedAccessException("Not authorized to delete this experience entry");
        }

        experienceRepository.delete(experience);
    }

    @Override
    @Transactional
    public CandidateProfileResponse updateSkills(Long userId, Set<String> skills) {
        CandidateProfile profile = getOrCreateProfile(userId);
        profile.setSkills(skills);
        CandidateProfile saved = profileRepository.save(profile);
        return mapToProfileResponse(saved);
    }

    private CandidateProfile getOrCreateProfile(Long userId) {
        return profileRepository.findByUserId(userId)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
                    return profileRepository.save(CandidateProfile.builder().user(user).build());
                });
    }

    private CandidateProfileResponse mapToProfileResponse(CandidateProfile p) {
        return CandidateProfileResponse.builder()
                .id(p.getId())
                .userId(p.getUser().getId())
                .fullName(p.getUser().getFullName())
                .email(p.getUser().getEmail())
                .headline(p.getHeadline())
                .summary(p.getSummary())
                .phone(p.getPhone())
                .location(p.getLocation())
                .linkedinUrl(p.getLinkedinUrl())
                .portfolioUrl(p.getPortfolioUrl())
                .skills(p.getSkills())
                .educations(p.getEducations().stream().map(this::mapToEducationResponse).collect(Collectors.toList()))
                .experiences(p.getExperiences().stream().map(this::mapToExperienceResponse).collect(Collectors.toList()))
                .build();
    }

    private EducationResponse mapToEducationResponse(Education e) {
        return EducationResponse.builder()
                .id(e.getId())
                .institution(e.getInstitution())
                .degree(e.getDegree())
                .fieldOfStudy(e.getFieldOfStudy())
                .startDate(e.getStartDate())
                .endDate(e.getEndDate())
                .grade(e.getGrade())
                .build();
    }

    private ExperienceResponse mapToExperienceResponse(Experience e) {
        return ExperienceResponse.builder()
                .id(e.getId())
                .companyName(e.getCompanyName())
                .title(e.getTitle())
                .location(e.getLocation())
                .startDate(e.getStartDate())
                .endDate(e.getEndDate())
                .description(e.getDescription())
                .isCurrent(e.isCurrent())
                .build();
    }
}
