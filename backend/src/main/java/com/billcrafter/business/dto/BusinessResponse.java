package com.billcrafter.business.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BusinessResponse {
    private String id;
    private String businessName;
    private String ownerName;
    private String businessType;
    private String email;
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
    private BusinessSettingsDTO settings;
    private LocalDateTime createdAt;
}
