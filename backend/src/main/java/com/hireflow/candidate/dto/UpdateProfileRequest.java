package com.hireflow.candidate.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Set;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UpdateProfileRequest {
    private String headline;
    private String summary;
    private String phone;
    private String location;
    private String linkedinUrl;
    private String portfolioUrl;
    private Set<String> skills;
}
