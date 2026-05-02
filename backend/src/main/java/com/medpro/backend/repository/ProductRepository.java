package com.medpro.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.medpro.backend.model.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
  List<Product> findByCategoryIgnoreCaseOrderByNameAsc(String category);
  List<Product> findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCaseOrderByNameAsc(String name, String category);
  List<Product> findAllByOrderByNameAsc();
}
