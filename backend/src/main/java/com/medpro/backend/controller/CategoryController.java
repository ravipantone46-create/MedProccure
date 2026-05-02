package com.medpro.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.medpro.backend.exception.ResourceNotFoundException;
import com.medpro.backend.model.Category;
import com.medpro.backend.repository.CategoryRepository;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {
  private final CategoryRepository categories;

  public CategoryController(CategoryRepository categories) {
    this.categories = categories;
  }

  @GetMapping
  public List<Category> list() {
    return categories.findAllByOrderByNameAsc();
  }

  @GetMapping("/{id}")
  public Category get(@PathVariable Long id) {
    return categories.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Category not found."));
  }
}
