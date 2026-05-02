package com.medpro.backend.service;

import java.util.UUID;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.medpro.backend.dto.AuthResponse;
import com.medpro.backend.dto.LoginRequest;
import com.medpro.backend.dto.RegisterRequest;
import com.medpro.backend.dto.UserResponse;
import com.medpro.backend.exception.BadRequestException;
import com.medpro.backend.model.UserAccount;
import com.medpro.backend.repository.UserAccountRepository;

@Service
public class AuthService {
  private final UserAccountRepository users;
  private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

  public AuthService(UserAccountRepository users) {
    this.users = users;
  }

  public AuthResponse register(RegisterRequest request) {
    String email = normalizeEmail(request.getEmail());
    if (users.existsByEmailIgnoreCase(email)) {
      throw new BadRequestException("An account with this email already exists.");
    }

    UserAccount user = new UserAccount();
    user.setName(request.getName());
    user.setEmail(email);
    user.setCompany(request.getCompany());
    user.setPasswordHash(passwordEncoder.encode(request.getPassword()));

    UserAccount saved = users.save(user);
    return new AuthResponse(createToken(), new UserResponse(saved));
  }

  public AuthResponse login(LoginRequest request) {
    String email = normalizeEmail(request.getEmail());
    UserAccount user = users.findByEmailIgnoreCase(email)
        .orElseThrow(() -> new BadRequestException("Invalid email or password."));

    if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
      throw new BadRequestException("Invalid email or password.");
    }

    return new AuthResponse(createToken(), new UserResponse(user));
  }

  private String normalizeEmail(String email) {
    return email == null ? null : email.trim().toLowerCase();
  }

  private String createToken() {
    return UUID.randomUUID().toString();
  }
}
