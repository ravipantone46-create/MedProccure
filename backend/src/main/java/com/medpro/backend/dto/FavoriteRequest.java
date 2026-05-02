package com.medpro.backend.dto;

import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

public class FavoriteRequest {
  @Email
  @NotBlank
  private String email;

  @NotNull
  private Long productId;

  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }
  public Long getProductId() { return productId; }
  public void setProductId(Long productId) { this.productId = productId; }
}
