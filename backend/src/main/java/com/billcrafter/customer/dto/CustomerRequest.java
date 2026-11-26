package com.billcrafter.customer.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerRequest {

    @NotBlank(message = "Customer name is required")
    @Size(min = 2, max = 150, message = "Customer name must be between 2 and 150 characters")
    private String name;

    @Email(message = "Invalid email format")
    private String email;

    private String phone;
    private String gstin;
    private String stateCode;
    private String addressLine1;
    private String addressLine2;
    private String city;
    private String state;
    private String postalCode;

    @Builder.Default
    private String country = "India";

    private String notes;
}
