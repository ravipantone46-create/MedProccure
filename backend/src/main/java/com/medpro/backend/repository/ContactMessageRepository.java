package com.medpro.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.medpro.backend.model.ContactMessage;

public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {
  List<ContactMessage> findAllByOrderByCreatedAtDesc();
}
