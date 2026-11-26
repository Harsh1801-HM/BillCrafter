package com.billcrafter.product;

import com.billcrafter.business.BusinessProfile;
import com.billcrafter.common.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "products", uniqueConstraints = {
        @UniqueConstraint(name = "uq_business_sku", columnNames = {"business_id", "sku"})
})
public class Product extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "business_id", nullable = false)
    private BusinessProfile business;

    @Column(name = "name", length = 150, nullable = false)
    private String name;

    @Column(name = "sku", length = 60, nullable = false)
    private String sku;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "hsn_sac", length = 30)
    private String hsnSac;

    @Column(name = "unit", length = 30, nullable = false)
    @Builder.Default
    private String unit = "PCS";

    @Column(name = "selling_price", precision = 19, scale = 4, nullable = false)
    @Builder.Default
    private BigDecimal sellingPrice = BigDecimal.ZERO;

    @Column(name = "tax_rate", precision = 5, scale = 2, nullable = false)
    @Builder.Default
    private BigDecimal taxRate = BigDecimal.ZERO;

    @Column(name = "stock_quantity")
    private Integer stockQuantity;

    @Column(name = "is_archived", nullable = false)
    @Builder.Default
    private boolean archived = false;
}
