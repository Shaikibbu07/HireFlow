package com.hireflow.auth.service;

import com.hireflow.auth.dto.AuthResponse;
import com.hireflow.auth.dto.LoginRequest;
import com.hireflow.auth.dto.RegisterRequest;
import com.hireflow.auth.entity.RefreshToken;
import com.hireflow.auth.repository.RefreshTokenRepository;
import com.hireflow.auth.security.JwtService;
import com.hireflow.candidate.repository.CandidateProfileRepository;
import com.hireflow.common.exception.DuplicateResourceException;
import com.hireflow.user.entity.Role;
import com.hireflow.user.entity.User;
import com.hireflow.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.Instant;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceImplTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private RefreshTokenRepository refreshTokenRepository;

    @Mock
    private CandidateProfileRepository candidateProfileRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    @Mock
    private AuthenticationManager authenticationManager;

    @InjectMocks
    private AuthServiceImpl authService;

    private User sampleUser;

    @BeforeEach
    void setUp() {
        sampleUser = User.builder()
                .id(1L)
                .fullName("John Doe")
                .email("john@example.com")
                .password("encoded_pass")
                .role(Role.CANDIDATE)
                .isActive(true)
                .build();
    }

    @Test
    @DisplayName("Should successfully register a candidate")
    void testRegisterSuccess() {
        RegisterRequest request = RegisterRequest.builder()
                .fullName("John Doe")
                .email("john@example.com")
                .password("password123")
                .role(Role.CANDIDATE)
                .build();

        when(userRepository.existsByEmail("john@example.com")).thenReturn(false);
        when(passwordEncoder.encode("password123")).thenReturn("encoded_pass");
        when(userRepository.save(any(User.class))).thenReturn(sampleUser);
        when(jwtService.generateToken(any())).thenReturn("sample_access_token");

        RefreshToken token = RefreshToken.builder()
                .user(sampleUser)
                .token("sample_refresh_token")
                .expiryDate(Instant.now().plusSeconds(3600))
                .build();
        when(refreshTokenRepository.save(any())).thenReturn(token);

        AuthResponse response = authService.register(request);

        assertNotNull(response);
        assertEquals("sample_access_token", response.getAccessToken());
        assertEquals("sample_refresh_token", response.getRefreshToken());
        assertEquals("John Doe", response.getUser().getFullName());
    }

    @Test
    @DisplayName("Should fail when registering with existing email")
    void testRegisterDuplicateEmail() {
        RegisterRequest request = RegisterRequest.builder()
                .fullName("John Doe")
                .email("john@example.com")
                .password("password123")
                .build();

        when(userRepository.existsByEmail("john@example.com")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> authService.register(request));
    }

    @Test
    @DisplayName("Should successfully login")
    void testLoginSuccess() {
        LoginRequest request = LoginRequest.builder()
                .email("john@example.com")
                .password("password123")
                .build();

        when(userRepository.findByEmail("john@example.com")).thenReturn(Optional.of(sampleUser));
        when(jwtService.generateToken(any())).thenReturn("access_token");

        RefreshToken token = RefreshToken.builder()
                .user(sampleUser)
                .token("refresh_token")
                .expiryDate(Instant.now().plusSeconds(3600))
                .build();
        when(refreshTokenRepository.save(any())).thenReturn(token);

        AuthResponse response = authService.login(request);

        assertNotNull(response);
        assertEquals("access_token", response.getAccessToken());
        assertEquals("john@example.com", response.getUser().getEmail());
    }
}
