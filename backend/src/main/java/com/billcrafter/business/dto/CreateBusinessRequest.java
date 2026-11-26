package com.billcrafter.business.dto;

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
public class CreateBusinessRequest {

    @NotBlank(message = "Business name is required")
    @Size(min = 2, max = 150, message = "Business name must be between 2 and 150 characters")
    private String businessName;

    @NotBlank(message = "Owner name is required")
    @Size(min = 2, max = 120, message = "Owner name must be between 2 and 120 characters")
    private String ownerName;

    @NotBlank(message = "Business type is required")
    private String businessType; // INDIVIDUAL, SOLE_PROPRIETORSHIP, PARTNERSHIP, COMPANY, OTHER

    @NotBlank(message = "Business email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Phone number is required")
    private String phone;

    private String logoUrl;
    private String gstin;
    private String website;

    @NotBlank(message = "Address Line 1 is required")
    private String addressLine1;

    private String addressLine2;

    @NotBlank(message = "City is required")
    private String city;

    @NotBlank(message = "State is required")
    private String state;

    @NotBlank(message = "Postal code is required")
    private String postalCode;

    @Builder.Default
    private String country = "India";

    private String currency;
    private String currencySymbol;
}
