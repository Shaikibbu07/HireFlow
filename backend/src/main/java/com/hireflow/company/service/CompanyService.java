package com.hireflow.company.service;

import com.hireflow.company.dto.CompanyRequest;
import com.hireflow.company.dto.CompanyResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface CompanyService {
    CompanyResponse createCompany(Long userId, CompanyRequest request);
    CompanyResponse updateCompany(Long userId, Long companyId, CompanyRequest request);
    CompanyResponse getCompanyById(Long id);
    Page<CompanyResponse> getAllCompanies(Pageable pageable);
    void deleteCompany(Long userId, Long companyId);
}
