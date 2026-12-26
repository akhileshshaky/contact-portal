
package com.maincrafts.contactportal.controller;

import com.maincrafts.contactportal.dto.ContactRequest;
import com.maincrafts.contactportal.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> submitContact(
            @Valid @RequestBody ContactRequest request) {

        contactService.processContact(request);

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "message", "Your message has been submitted successfully!"
                )
        );
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationErrors(
            MethodArgumentNotValidException exception) {

        FieldError fieldError = exception.getBindingResult()
                .getFieldErrors()
                .get(0);

        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of(
                        "success", false,
                        "message", fieldError.getDefaultMessage()
                ));
    }
}
