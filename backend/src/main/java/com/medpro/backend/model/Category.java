package com.medpro.backend.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

@Entity
public class Category {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false, unique = true)
  private String name;

  @Column(length = 500)
  private String description;

  private Integer productCount;
  private String image;
  private String icon;

  public Category() {
  }

  public Category(String name, String description, Integer productCount, String image, String icon) {
    this.name = name;
    this.description = description;
    this.productCount = productCount;
    this.image = image;
    this.icon = icon;
  }

  public Long getId() { return id; }
  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
  public String getDescription() { return description; }
  public void setDescription(String description) { this.description = description; }
  public Integer getProductCount() { return productCount; }
  public void setProductCount(Integer productCount) { this.productCount = productCount; }
  public String getImage() { return image; }
  public void setImage(String image) { this.image = image; }
  public String getIcon() { return icon; }
  public void setIcon(String icon) { this.icon = icon; }
}
