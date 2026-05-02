package com.medpro.backend.controller;

import java.util.List;

import javax.validation.Valid;
import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;

import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.medpro.backend.dto.CartRequest;
import com.medpro.backend.dto.QuantityRequest;
import com.medpro.backend.model.CartItem;
import com.medpro.backend.service.CartService;

@Validated
@RestController
@RequestMapping("/api/cart")
public class CartController {
  private final CartService cartService;

  public CartController(CartService cartService) {
    this.cartService = cartService;
  }

  @GetMapping
  public List<CartItem> list(@RequestParam @Email @NotBlank String email) {
    return cartService.list(email);
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public CartItem add(@Valid @RequestBody CartRequest request) {
    return cartService.add(request);
  }

  @PatchMapping("/{id}")
  public CartItem update(@PathVariable Long id, @Valid @RequestBody QuantityRequest request) {
    return cartService.update(id, request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void delete(@PathVariable Long id) {
    cartService.delete(id);
  }
}
