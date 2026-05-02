package com.medpro.backend.dto;

import javax.validation.constraints.Min;

public class QuantityRequest {
  @Min(1)
  private Integer quantity;

  public Integer getQuantity() { return quantity; }
  public void setQuantity(Integer quantity) { this.quantity = quantity; }
}
