package com.medpro.backend.dto;

import com.medpro.backend.model.UserAccount;

public class UserResponse {
  private Long id;
  private String name;
  private String email;
  private String company;

  public UserResponse(UserAccount user) {
    this.id = user.getId();
    this.name = user.getName();
    this.email = user.getEmail();
    this.company = user.getCompany();
  }

  public Long getId() { return id; }
  public String getName() { return name; }
  public String getEmail() { return email; }
  public String getCompany() { return company; }
}
