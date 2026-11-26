package com.billcrafter.dashboard;

import com.billcrafter.business.BusinessProfile;
import com.billcrafter.business.BusinessService;
import com.billcrafter.customer.CustomerRepository;
import com.billcrafter.dashboard.dto.DashboardResponse;
import com.billcrafter.invoice.Invoice;
import com.billcrafter.invoice.InvoiceRepository;
import com.billcrafter.product.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final BusinessService businessService;
    private final CustomerRepository customerRepository;
    private final ProductRepository productRepository;
    private final InvoiceRepository invoiceRepository;

    @Transactional(readOnly = true)
    public DashboardResponse getDashboardMetrics(String businessId, String userId) {
        BusinessProfile business = businessService.getVerifiedBusiness(businessId, userId);

        long customerCount = customerRepository.countByBusinessIdAndArchivedFalse(businessId);
        long productCount = productRepository.countByBusinessIdAndArchivedFalse(businessId);
        long invoiceCount = invoiceRepository.countByBusinessIdAndArchivedFalse(businessId);

        // Fetch up to 5 recent invoices from the real database repository
        List<Invoice> recentInvoicesEntities = invoiceRepository.findTop5RecentInvoices(
                businessId, PageRequest.of(0, 5));

        BigDecimal totalRevenue = BigDecimal.ZERO;
        BigDecimal amountCollected = BigDecimal.ZERO;

        for (Invoice invoice : recentInvoicesEntities) {
            if (invoice.getTotalAmount() != null) {
                totalRevenue = totalRevenue.add(invoice.getTotalAmount());
            }
            if (invoice.getAmountPaid() != null) {
                amountCollected = amountCollected.add(invoice.getAmountPaid());
            }
        }

        BigDecimal outstandingPayments = totalRevenue.subtract(amountCollected);
        if (outstandingPayments.compareTo(BigDecimal.ZERO) < 0) {
            outstandingPayments = BigDecimal.ZERO;
        }

        List<DashboardResponse.RecentInvoiceDTO> recentInvoices = recentInvoicesEntities.stream()
                .map(inv -> DashboardResponse.RecentInvoiceDTO.builder()
                        .id(inv.getId())
                        .invoiceNumber(inv.getInvoiceNumber())
                        .customerName(inv.getCustomer() != null ? inv.getCustomer().getName() : "N/A")
                        .totalAmount(inv.getTotalAmount())
                        .amountPaid(inv.getAmountPaid())
                        .status(inv.getStatus().name())
                        .issueDate(inv.getIssueDate())
                        .dueDate(inv.getDueDate())
                        .build())
                .collect(Collectors.toList());

        String currency = business.getSettings() != null ? business.getSettings().getCurrency() : "INR";
        String currencySymbol = business.getSettings() != null ? business.getSettings().getCurrencySymbol() : "₹";

        return DashboardResponse.builder()
                .businessId(business.getId())
                .businessName(business.getBusinessName())
                .currency(currency)
                .currencySymbol(currencySymbol)
                .totalCustomers(customerCount)
                .totalProducts(productCount)
                .totalInvoices(invoiceCount)
                .totalRevenue(totalRevenue)
                .amountCollected(amountCollected)
                .outstandingPayments(outstandingPayments)
                .recentInvoices(recentInvoices)
                .build();
    }
}
