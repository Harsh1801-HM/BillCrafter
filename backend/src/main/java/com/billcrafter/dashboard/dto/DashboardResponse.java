package com.billcrafter.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponse {
    private String businessId;
    private String businessName;
    private String currency;
    private String currencySymbol;

    // Metrics
    private long totalCustomers;
    private long totalProducts;
    private long totalInvoices;
    private BigDecimal totalRevenue;
    private BigDecimal amountCollected;
    private BigDecimal outstandingPayments;

    // Recent activity
    private List<RecentInvoiceDTO> recentInvoices;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RecentInvoiceDTO {
        private String id;
        private String invoiceNumber;
        private String customerName;
        private BigDecimal totalAmount;
        private BigDecimal amountPaid;
        private String status;
        private LocalDate issueDate;
        private LocalDate dueDate;
    }
}
