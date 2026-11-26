package com.billcrafter.dashboard;

import com.billcrafter.business.BusinessProfile;
import com.billcrafter.business.BusinessService;
import com.billcrafter.business.BusinessSettings;
import com.billcrafter.customer.CustomerRepository;
import com.billcrafter.invoice.Invoice;
import com.billcrafter.invoice.InvoiceRepository;
import com.billcrafter.invoice.InvoiceStatus;
import com.billcrafter.product.ProductRepository;
import com.billcrafter.user.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Collections;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DashboardServiceTest {

    @Mock
    private BusinessService businessService;

    @Mock
    private CustomerRepository customerRepository;

    @Mock
    private ProductRepository productRepository;

    @Mock
    private InvoiceRepository invoiceRepository;

    @InjectMocks
    private DashboardService dashboardService;

    private BusinessProfile business;

    @BeforeEach
    void setUp() {
        User user = User.builder().build();
        user.setId("user-1");

        BusinessSettings settings = BusinessSettings.builder()
                .currency("INR")
                .currencySymbol("₹")
                .build();

        business = BusinessProfile.builder()
                .user(user)
                .businessName("Acme Studio")
                .settings(settings)
                .build();
        business.setId("biz-1");
    }

    @Test
    void getDashboardMetrics_CalculatesAccurately() {
        when(businessService.getVerifiedBusiness("biz-1", "user-1")).thenReturn(business);
        when(customerRepository.countByBusinessIdAndArchivedFalse("biz-1")).thenReturn(12L);
        when(productRepository.countByBusinessIdAndArchivedFalse("biz-1")).thenReturn(5L);
        when(invoiceRepository.countByBusinessIdAndArchivedFalse("biz-1")).thenReturn(2L);

        Invoice inv1 = Invoice.builder()
                .invoiceNumber("INV-001")
                .totalAmount(new BigDecimal("15000.00"))
                .amountPaid(new BigDecimal("10000.00"))
                .status(InvoiceStatus.SENT)
                .issueDate(LocalDate.now())
                .dueDate(LocalDate.now().plusDays(15))
                .build();
        inv1.setId("inv-1");

        when(invoiceRepository.findTop5RecentInvoices(eq("biz-1"), any(Pageable.class)))
                .thenReturn(List.of(inv1));

        var response = dashboardService.getDashboardMetrics("biz-1", "user-1");

        assertNotNull(response);
        assertEquals(12L, response.getTotalCustomers());
        assertEquals(5L, response.getTotalProducts());
        assertEquals(2L, response.getTotalInvoices());
        assertEquals(new BigDecimal("15000.00"), response.getTotalRevenue());
        assertEquals(new BigDecimal("10000.00"), response.getAmountCollected());
        assertEquals(new BigDecimal("5000.00"), response.getOutstandingPayments());
        assertEquals(1, response.getRecentInvoices().size());
        assertEquals("INV-001", response.getRecentInvoices().get(0).getInvoiceNumber());
    }
}
