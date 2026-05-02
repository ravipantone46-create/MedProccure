package com.medpro.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.medpro.backend.model.FavoriteItem;

public interface FavoriteItemRepository extends JpaRepository<FavoriteItem, Long> {
  List<FavoriteItem> findByEmailIgnoreCaseOrderByIdAsc(String email);
  Optional<FavoriteItem> findByEmailIgnoreCaseAndProductId(String email, Long productId);
}
