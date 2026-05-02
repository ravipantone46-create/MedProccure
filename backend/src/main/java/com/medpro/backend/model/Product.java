package com.medpro.backend.model;

import java.math.BigDecimal;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.validation.constraints.DecimalMin;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

@Entity
public class Product {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @NotBlank
  @Column(nullable = false)
  private String name;

  @NotBlank
  @Column(nullable = false)
  private String category;

  @NotNull
  @DecimalMin("0.0")
  @Column(nullable = false, precision = 12, scale = 2)
  private BigDecimal price;

  @Column(precision = 12, scale = 2)
  private BigDecimal originalPrice;

  private Double rating;
  private Integer reviews;

  @Column(length = 700)
  private String image;

  private String badge;
  private Integer stockQuantity;

  @Column(length = 1000)
  private String description;

  public Product() {
  }

  public Product(String name, String category, BigDecimal price, BigDecimal originalPrice, Double rating, Integer reviews, String image, String badge, Integer stockQuantity, String description) {
    this.name = name;
    this.category = category;
    this.price = price;
    this.originalPrice = originalPrice;
    this.rating = rating;
    this.reviews = reviews;
    this.image = image;
    this.badge = badge;
    this.stockQuantity = stockQuantity;
    this.description = description;
  }

  public Long getId() { return id; }
  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
  public String getCategory() { return category; }
  public void setCategory(String category) { this.category = category; }
  public BigDecimal getPrice() { return price; }
  public void setPrice(BigDecimal price) { this.price = price; }
  public BigDecimal getOriginalPrice() { return originalPrice; }
  public void setOriginalPrice(BigDecimal originalPrice) { this.originalPrice = originalPrice; }
  public Double getRating() { return rating; }
  public void setRating(Double rating) { this.rating = rating; }
  public Integer getReviews() { return reviews; }
  public void setReviews(Integer reviews) { this.reviews = reviews; }
  public String getImage() { return image; }
  public void setImage(String image) { this.image = image; }
  public String getBadge() { return badge; }
  public void setBadge(String badge) { this.badge = badge; }
  public Integer getStockQuantity() { return stockQuantity; }
  public void setStockQuantity(Integer stockQuantity) { this.stockQuantity = stockQuantity; }
  public String getDescription() { return description; }
  public void setDescription(String description) { this.description = description; }
}
