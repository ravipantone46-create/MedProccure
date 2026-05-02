package com.medpro.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.medpro.backend.model.CartItem;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
  List<CartItem> findByEmailIgnoreCaseOrderByIdAsc(String email);
  Optional<CartItem> findByEmailIgnoreCaseAndProductId(String email, Long productId);
}
