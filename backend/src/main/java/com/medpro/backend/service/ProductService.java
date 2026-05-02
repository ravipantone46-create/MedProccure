package com.medpro.backend.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.medpro.backend.exception.ResourceNotFoundException;
import com.medpro.backend.model.Product;
import com.medpro.backend.repository.ProductRepository;

@Service
public class ProductService {
  private final ProductRepository products;

  public ProductService(ProductRepository products) {
    this.products = products;
  }

  public List<Product> findProducts(String category, String search) {
    String normalizedCategory = trim(category);
    String normalizedSearch = trim(search);

    List<Product> result;
    if (normalizedSearch != null) {
      result = products.findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCaseOrderByNameAsc(normalizedSearch, normalizedSearch);
    } else if (normalizedCategory != null && !"All".equalsIgnoreCase(normalizedCategory)) {
      result = products.findByCategoryIgnoreCaseOrderByNameAsc(normalizedCategory);
    } else {
      result = products.findAllByOrderByNameAsc();
    }

    if (normalizedSearch != null && normalizedCategory != null && !"All".equalsIgnoreCase(normalizedCategory)) {
      return result.stream()
          .filter(product -> normalizedCategory.equalsIgnoreCase(product.getCategory()))
          .collect(Collectors.toList());
    }
    return result;
  }

  public Product getProduct(Long id) {
    return products.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Product not found."));
  }

  public Product save(Product product) {
    return products.save(product);
  }

  private String trim(String value) {
    if (value == null || value.trim().isEmpty()) {
      return null;
    }
    return value.trim();
  }
}
