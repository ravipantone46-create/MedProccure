package com.medpro.backend.dto;

import javax.validation.constraints.Email;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

public class CartRequest {
  @Email
  @NotBlank
  private String email;

  @NotNull
  private Long productId;

  @Min(1)
  private Integer quantity = 1;

  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }
  public Long getProductId() { return productId; }
  public void setProductId(Long productId) { this.productId = productId; }
  public Integer getQuantity() { return quantity; }
  public void setQuantity(Integer quantity) { this.quantity = quantity; }
}
