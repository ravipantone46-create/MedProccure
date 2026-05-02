package com.medpro.backend.controller;

import java.util.List;

import javax.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.medpro.backend.dto.ContactRequest;
import com.medpro.backend.model.ContactMessage;
import com.medpro.backend.repository.ContactMessageRepository;

@RestController
@RequestMapping("/api/contact")
public class ContactController {
  private final ContactMessageRepository messages;

  public ContactController(ContactMessageRepository messages) {
    this.messages = messages;
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public ContactMessage create(@Valid @RequestBody ContactRequest request) {
    ContactMessage message = new ContactMessage();
    message.setName(request.getName());
    message.setEmail(request.getEmail().trim().toLowerCase());
    message.setPhone(request.getPhone());
    message.setCompany(request.getCompany());
    message.setSubject(request.getSubject());
    message.setMessage(request.getMessage());
    return messages.save(message);
  }

  @GetMapping
  public List<ContactMessage> list() {
    return messages.findAllByOrderByCreatedAtDesc();
  }
}
