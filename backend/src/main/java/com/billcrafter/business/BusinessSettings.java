package com.billcrafter.business;

import com.billcrafter.common.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "business_settings")
public class BusinessSettings extends BaseEntity {

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "business_id", nullable = false, unique = true)
    private BusinessProfile businessProfile;

    @Column(name = "currency", length = 10, nullable = false)
    @Builder.Default
    private String currency = "INR";

    @Column(name = "currency_symbol", length = 10, nullable = false)
    @Builder.Default
    private String currencySymbol = "₹";

    @Column(name = "invoice_prefix", length = 20, nullable = false)
    @Builder.Default
    private String invoicePrefix = "INV-";

    @Column(name = "next_invoice_number", nullable = false)
    @Builder.Default
    private int nextInvoiceNumber = 1;

    @Column(name = "default_payment_terms_days", nullable = false)
    @Builder.Default
    private int defaultPaymentTermsDays = 15;

    @Column(name = "tax_label", length = 30, nullable = false)
    @Builder.Default
    private String taxLabel = "GST";

    @Column(name = "terms_and_conditions", columnDefinition = "TEXT")
    private String termsAndConditions;

    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;
}
