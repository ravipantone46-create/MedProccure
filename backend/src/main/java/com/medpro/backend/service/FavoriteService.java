package com.medpro.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.medpro.backend.dto.FavoriteRequest;
import com.medpro.backend.exception.ResourceNotFoundException;
import com.medpro.backend.model.FavoriteItem;
import com.medpro.backend.model.Product;
import com.medpro.backend.repository.FavoriteItemRepository;
import com.medpro.backend.repository.ProductRepository;

@Service
public class FavoriteService {
  private final FavoriteItemRepository favoriteItems;
  private final ProductRepository products;

  public FavoriteService(FavoriteItemRepository favoriteItems, ProductRepository products) {
    this.favoriteItems = favoriteItems;
    this.products = products;
  }

  public List<FavoriteItem> list(String email) {
    return favoriteItems.findByEmailIgnoreCaseOrderByIdAsc(email);
  }

  public FavoriteItem add(FavoriteRequest request) {
    Product product = products.findById(request.getProductId())
        .orElseThrow(() -> new ResourceNotFoundException("Product not found."));

    FavoriteItem item = favoriteItems.findByEmailIgnoreCaseAndProductId(request.getEmail(), request.getProductId())
        .orElseGet(FavoriteItem::new);
    item.setEmail(request.getEmail().trim().toLowerCase());
    item.setProduct(product);
    return favoriteItems.save(item);
  }

  public void delete(Long id) {
    if (!favoriteItems.existsById(id)) {
      throw new ResourceNotFoundException("Favorite item not found.");
    }
    favoriteItems.deleteById(id);
  }
}
