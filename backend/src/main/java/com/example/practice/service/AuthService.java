package com.example.practice.service;



import org.springframework.stereotype.Service;

import com.example.practice.dto.AuthResponse;
import com.example.practice.dto.LoginRequest;
import com.example.practice.dto.RegisterRequest;
import com.example.practice.entity.User;
import com.example.practice.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    // REGISTER USER
    public AuthResponse register(RegisterRequest request) {

        if (userRepository.findByMobileNumber(
                request.getMobileNumber()).isPresent()) {

            return new AuthResponse(
                    null,
                    null,
                    null,
                    null,
                    "Mobile number already registered"
            );
        }

        User user = User.builder()
                .name(request.getName())
                .mobileNumber(request.getMobileNumber())
                .email(request.getEmail())
                .password(request.getPassword())
                .role("CUSTOMER")
                .build();

        User savedUser = userRepository.save(user);

        return new AuthResponse(
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getRole(),
                "Registration Successful"
        );
    }

    // LOGIN USER
    public AuthResponse login(LoginRequest request) {

        User user = userRepository.findByMobileNumber(
                request.getMobileNumber())
                .orElse(null);

        if (user == null) {

            return new AuthResponse(
                    null,
                    null,
                    null,
                    null,
                    "User not found"
            );
        }

        if (!user.getPassword()
                .equals(request.getPassword())) {

            return new AuthResponse(
                    null,
                    null,
                    null,
                    null,
                    "Invalid password"
            );
        }

        return new AuthResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                "Login Successful"
        );
    }
}