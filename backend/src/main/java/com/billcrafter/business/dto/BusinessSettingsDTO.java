package com.billcrafter.business.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BusinessSettingsDTO {
    @NotBlank(message = "Currency is required")
    private String currency;

    @NotBlank(message = "Currency symbol is required")
    private String currencySymbol;

    private String invoicePrefix;
    private int nextInvoiceNumber;
    private int defaultPaymentTermsDays;
    private String taxLabel;
    private String termsAndConditions;
    private String notes;
}
