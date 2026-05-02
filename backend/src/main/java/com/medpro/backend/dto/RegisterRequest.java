package com.medpro.backend.dto;

import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;

public class RegisterRequest {
  @NotBlank
  private String name;

  @Email
  @NotBlank
  private String email;

  private String company;

  @NotBlank
  @Size(min = 8)
  private String password;

  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }
  public String getCompany() { return company; }
  public void setCompany(String company) { this.company = company; }
  public String getPassword() { return password; }
  public void setPassword(String password) { this.password = password; }
}
