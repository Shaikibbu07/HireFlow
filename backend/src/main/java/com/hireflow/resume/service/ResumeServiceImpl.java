package com.hireflow.resume.service;

import com.hireflow.common.exception.BadRequestException;
import com.hireflow.common.exception.ResourceNotFoundException;
import com.hireflow.common.exception.UnauthorizedAccessException;
import com.hireflow.resume.dto.ResumeResponse;
import com.hireflow.resume.entity.Resume;
import com.hireflow.resume.repository.ResumeRepository;
import com.hireflow.user.entity.User;
import com.hireflow.user.repository.UserRepository;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class ResumeServiceImpl implements ResumeService {

    private final ResumeRepository resumeRepository;
    private final UserRepository userRepository;

    @Value("${app.upload.dir:./uploads}")
    private String uploadDir;

    private Path rootLocation;

    @PostConstruct
    public void init() {
        this.rootLocation = Paths.get(uploadDir, "resumes");
        try {
            Files.createDirectories(this.rootLocation);
        } catch (IOException e) {
            log.error("Could not initialize storage directory", e);
        }
    }

    @Override
    @Transactional
    public ResumeResponse uploadResume(Long userId, MultipartFile file) {
        if (file.isEmpty()) {
            throw new BadRequestException("File cannot be empty");
        }

        String originalFilename = file.getOriginalFilename();
        if (originalFilename == null) {
            throw new BadRequestException("Invalid filename");
        }

        String extension = "";
        int dotIndex = originalFilename.lastIndexOf('.');
        if (dotIndex > 0) {
            extension = originalFilename.substring(dotIndex).toLowerCase();
        }

        if (!List.of(".pdf", ".doc", ".docx").contains(extension)) {
            throw new BadRequestException("Only PDF, DOC, and DOCX files are allowed");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new BadRequestException("File size exceeds 5MB limit");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        String storageKey = UUID.randomUUID().toString() + extension;
        Path destination = this.rootLocation.resolve(storageKey);

        try {
            Files.copy(file.getInputStream(), destination, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            throw new BadRequestException("Failed to store file: " + e.getMessage());
        }

        Resume resume = Resume.builder()
                .candidate(user)
                .fileName(originalFilename)
                .storageKey(storageKey)
                .fileType(file.getContentType())
                .fileSize(file.getSize())
                .build();

        Resume saved = resumeRepository.save(resume);
        log.info("Saved resume {} for candidate {}", saved.getId(), userId);
        return mapToResponse(saved);
    }

    @Override
    public List<ResumeResponse> getUserResumes(Long userId) {
        return resumeRepository.findByCandidateId(userId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public Resume getResumeEntityById(Long id) {
        return resumeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resume", "id", id));
    }

    @Override
    public ResumeResponse getResumeById(Long id) {
        return mapToResponse(getResumeEntityById(id));
    }

    @Override
    public Resource downloadResume(Long id, Long userId) {
        Resume resume = getResumeEntityById(id);
        Path file = rootLocation.resolve(resume.getStorageKey());
        try {
            Resource resource = new UrlResource(file.toUri());
            if (resource.exists() || resource.isReadable()) {
                return resource;
            } else {
                throw new ResourceNotFoundException("Resume file", "id", id);
            }
        } catch (MalformedURLException e) {
            throw new BadRequestException("Error reading resume file");
        }
    }

    @Override
    @Transactional
    public void deleteResume(Long userId, Long id) {
        Resume resume = getResumeEntityById(id);
        if (!resume.getCandidate().getId().equals(userId)) {
            throw new UnauthorizedAccessException("Not authorized to delete this resume");
        }

        try {
            Path file = rootLocation.resolve(resume.getStorageKey());
            Files.deleteIfExists(file);
        } catch (IOException e) {
            log.warn("Could not delete resume physical file: {}", resume.getStorageKey());
        }

        resumeRepository.delete(resume);
    }

    private ResumeResponse mapToResponse(Resume r) {
        return ResumeResponse.builder()
                .id(r.getId())
                .fileName(r.getFileName())
                .fileType(r.getFileType())
                .fileSize(r.getFileSize())
                .uploadedAt(r.getUploadedAt())
                .build();
    }
}
