package com.medpro.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.medpro.backend.dto.CartRequest;
import com.medpro.backend.dto.QuantityRequest;
import com.medpro.backend.exception.ResourceNotFoundException;
import com.medpro.backend.model.CartItem;
import com.medpro.backend.model.Product;
import com.medpro.backend.repository.CartItemRepository;
import com.medpro.backend.repository.ProductRepository;

@Service
public class CartService {
  private final CartItemRepository cartItems;
  private final ProductRepository products;

  public CartService(CartItemRepository cartItems, ProductRepository products) {
    this.cartItems = cartItems;
    this.products = products;
  }

  public List<CartItem> list(String email) {
    return cartItems.findByEmailIgnoreCaseOrderByIdAsc(email);
  }

  public CartItem add(CartRequest request) {
    Product product = products.findById(request.getProductId())
        .orElseThrow(() -> new ResourceNotFoundException("Product not found."));

    CartItem item = cartItems.findByEmailIgnoreCaseAndProductId(request.getEmail(), request.getProductId())
        .orElseGet(CartItem::new);
    item.setEmail(request.getEmail().trim().toLowerCase());
    item.setProduct(product);
    item.setQuantity((item.getQuantity() == null ? 0 : item.getQuantity()) + request.getQuantity());
    return cartItems.save(item);
  }

  public CartItem update(Long id, QuantityRequest request) {
    CartItem item = cartItems.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Cart item not found."));
    item.setQuantity(request.getQuantity());
    return cartItems.save(item);
  }

  public void delete(Long id) {
    if (!cartItems.existsById(id)) {
      throw new ResourceNotFoundException("Cart item not found.");
    }
    cartItems.deleteById(id);
  }
}
