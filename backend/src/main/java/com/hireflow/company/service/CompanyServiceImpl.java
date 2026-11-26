package com.hireflow.company.service;

import com.hireflow.common.exception.DuplicateResourceException;
import com.hireflow.common.exception.ResourceNotFoundException;
import com.hireflow.common.exception.UnauthorizedAccessException;
import com.hireflow.company.dto.CompanyRequest;
import com.hireflow.company.dto.CompanyResponse;
import com.hireflow.company.entity.Company;
import com.hireflow.company.repository.CompanyRepository;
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
public class CompanyServiceImpl implements CompanyService {

    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public CompanyResponse createCompany(Long userId, CompanyRequest request) {
        if (companyRepository.existsByNameIgnoreCase(request.getName())) {
            throw new DuplicateResourceException("Company already exists with name: " + request.getName());
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Company company = Company.builder()
                .name(request.getName())
                .description(request.getDescription())
                .website(request.getWebsite())
                .industry(request.getIndustry())
                .location(request.getLocation())
                .logoUrl(request.getLogoUrl())
                .createdBy(user)
                .build();

        Company saved = companyRepository.save(company);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public CompanyResponse updateCompany(Long userId, Long companyId, CompanyRequest request) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new ResourceNotFoundException("Company", "id", companyId));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        if (!company.getCreatedBy().getId().equals(userId) && user.getRole() != Role.ADMIN) {
            throw new UnauthorizedAccessException("Not authorized to update this company");
        }

        company.setName(request.getName());
        company.setDescription(request.getDescription());
        company.setWebsite(request.getWebsite());
        company.setIndustry(request.getIndustry());
        company.setLocation(request.getLocation());
        company.setLogoUrl(request.getLogoUrl());

        Company saved = companyRepository.save(company);
        return mapToResponse(saved);
    }

    @Override
    public CompanyResponse getCompanyById(Long id) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company", "id", id));
        return mapToResponse(company);
    }

    @Override
    public Page<CompanyResponse> getAllCompanies(Pageable pageable) {
        return companyRepository.findAll(pageable).map(this::mapToResponse);
    }

    @Override
    @Transactional
    public void deleteCompany(Long userId, Long companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new ResourceNotFoundException("Company", "id", companyId));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        if (!company.getCreatedBy().getId().equals(userId) && user.getRole() != Role.ADMIN) {
            throw new UnauthorizedAccessException("Not authorized to delete this company");
        }

        companyRepository.delete(company);
    }

    private CompanyResponse mapToResponse(Company c) {
        return CompanyResponse.builder()
                .id(c.getId())
                .name(c.getName())
                .description(c.getDescription())
                .website(c.getWebsite())
                .industry(c.getIndustry())
                .location(c.getLocation())
                .logoUrl(c.getLogoUrl())
                .createdById(c.getCreatedBy() != null ? c.getCreatedBy().getId() : null)
                .createdAt(c.getCreatedAt())
                .build();
    }
}
