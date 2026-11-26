package com.billcrafter.product.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductRequest {

    @NotBlank(message = "Product name is required")
    @Size(min = 2, max = 150, message = "Product name must be between 2 and 150 characters")
    private String name;

    @NotBlank(message = "SKU is required")
    @Size(min = 1, max = 60, message = "SKU cannot exceed 60 characters")
    private String sku;

    private String description;
    private String hsnSac;

    @NotBlank(message = "Unit is required")
    @Builder.Default
    private String unit = "PCS";

    @NotNull(message = "Selling price is required")
    @DecimalMin(value = "0.0", inclusive = true, message = "Selling price cannot be negative")
    private BigDecimal sellingPrice;

    @NotNull(message = "Tax rate is required")
    @DecimalMin(value = "0.0", inclusive = true, message = "Tax rate cannot be negative")
    @DecimalMax(value = "100.0", inclusive = true, message = "Tax rate cannot exceed 100%")
    @Builder.Default
    private BigDecimal taxRate = BigDecimal.ZERO;

    @Min(value = 0, message = "Stock quantity cannot be negative")
    private Integer stockQuantity;
}
