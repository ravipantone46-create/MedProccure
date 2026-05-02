package com.medpro.backend.controller;

import java.util.List;

import javax.validation.Valid;
import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;

import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.medpro.backend.dto.FavoriteRequest;
import com.medpro.backend.model.FavoriteItem;
import com.medpro.backend.service.FavoriteService;

@Validated
@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {
  private final FavoriteService favoriteService;

  public FavoriteController(FavoriteService favoriteService) {
    this.favoriteService = favoriteService;
  }

  @GetMapping
  public List<FavoriteItem> list(@RequestParam @Email @NotBlank String email) {
    return favoriteService.list(email);
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public FavoriteItem add(@Valid @RequestBody FavoriteRequest request) {
    return favoriteService.add(request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void delete(@PathVariable Long id) {
    favoriteService.delete(id);
  }
}
