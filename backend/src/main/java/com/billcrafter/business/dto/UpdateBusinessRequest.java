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
public class UpdateBusinessRequest {

    @NotBlank(message = "Business name cannot be blank")
    @Size(min = 2, max = 150)
    private String businessName;

    @NotBlank(message = "Owner name cannot be blank")
    @Size(min = 2, max = 120)
    private String ownerName;

    private String businessType;

    @NotBlank(message = "Email cannot be blank")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Phone cannot be blank")
    private String phone;

    private String logoUrl;
    private String gstin;
    private String website;
    private String addressLine1;
    private String addressLine2;
    private String city;
    private String state;
    private String postalCode;
    private String country;
}
