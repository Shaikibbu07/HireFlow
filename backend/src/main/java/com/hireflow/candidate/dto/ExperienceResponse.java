package com.hireflow.candidate.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExperienceResponse {
    private Long id;
    private String companyName;
    private String title;
    private String location;
    private LocalDate startDate;
    private LocalDate endDate;
    private String description;
    private boolean isCurrent;
}
