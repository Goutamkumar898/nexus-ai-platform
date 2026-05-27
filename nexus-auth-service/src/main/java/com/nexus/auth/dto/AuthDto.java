package com.nexus.auth.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

public class AuthDto {

    @Data
    public static class RegisterRequest {
        @NotBlank private String name;
        @Email @NotBlank private String email;
        @NotBlank @Size(min = 8) private String password;
        private String role = "USER";
    }

    @Data
    public static class LoginRequest {
        @Email @NotBlank private String email;
        @NotBlank private String password;
    }

    @Data
    public static class AuthResponse {
        private String token;
        private String name;
        private String email;
        private String role;
        private Long userId;

        public AuthResponse(String token, String name, String email, String role, Long userId) {
            this.token = token; this.name = name;
            this.email = email; this.role = role; this.userId = userId;
        }
    }

    @Data
    public static class UserDto {
        private Long id;
        private String name;
        private String email;
        private String role;
        private boolean active;
    }
}
