package com.medpro.backend.dto;

import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;

public class ContactRequest {
  @NotBlank
  private String name;

  @Email
  @NotBlank
  private String email;

  private String phone;
  private String company;

  @NotBlank
  private String subject;

  @NotBlank
  private String message;

  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }
  public String getPhone() { return phone; }
  public void setPhone(String phone) { this.phone = phone; }
  public String getCompany() { return company; }
  public void setCompany(String company) { this.company = company; }
  public String getSubject() { return subject; }
  public void setSubject(String subject) { this.subject = subject; }
  public String getMessage() { return message; }
  public void setMessage(String message) { this.message = message; }
}
