package com.hireflow.resume.service;

import com.hireflow.resume.dto.ResumeResponse;
import com.hireflow.resume.entity.Resume;
import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ResumeService {
    ResumeResponse uploadResume(Long userId, MultipartFile file);
    List<ResumeResponse> getUserResumes(Long userId);
    Resume getResumeEntityById(Long id);
    ResumeResponse getResumeById(Long id);
    Resource downloadResume(Long id, Long userId);
    void deleteResume(Long userId, Long id);
}
