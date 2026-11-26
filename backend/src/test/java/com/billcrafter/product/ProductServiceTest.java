package com.billcrafter.product;

import com.billcrafter.business.BusinessProfile;
import com.billcrafter.business.BusinessService;
import com.billcrafter.exception.BadRequestException;
import com.billcrafter.product.dto.ProductRequest;
import com.billcrafter.user.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private BusinessService businessService;

    @InjectMocks
    private ProductService productService;

    private BusinessProfile business;

    @BeforeEach
    void setUp() {
        User user = User.builder().build();
        user.setId("user-1");

        business = BusinessProfile.builder()
                .user(user)
                .businessName("Acme Studio")
                .build();
        business.setId("biz-1");
    }

    @Test
    void createProduct_Success() {
        ProductRequest request = ProductRequest.builder()
                .name("Website Development")
                .sku("SRV-WEB-01")
                .description("Custom web development service")
                .unit("HRS")
                .sellingPrice(new BigDecimal("2500.0000"))
                .taxRate(new BigDecimal("18.00"))
                .build();

        when(businessService.getVerifiedBusiness("biz-1", "user-1")).thenReturn(business);
        when(productRepository.existsByBusinessIdAndSkuAndArchivedFalse("biz-1", "SRV-WEB-01")).thenReturn(false);
        when(productRepository.save(any(Product.class))).thenAnswer(i -> {
            Product p = i.getArgument(0);
            p.setId("prod-1");
            return p;
        });

        var response = productService.createProduct("biz-1", "user-1", request);

        assertNotNull(response);
        assertEquals("SRV-WEB-01", response.getSku());
        assertEquals("Website Development", response.getName());
        assertEquals(new BigDecimal("2500.0000"), response.getSellingPrice());
        verify(productRepository).save(any(Product.class));
    }

    @Test
    void createProduct_ThrowsWhenDuplicateSku() {
        ProductRequest request = ProductRequest.builder()
                .name("Website Development")
                .sku("SRV-WEB-01")
                .sellingPrice(new BigDecimal("2500.0000"))
                .taxRate(new BigDecimal("18.00"))
                .build();

        when(businessService.getVerifiedBusiness("biz-1", "user-1")).thenReturn(business);
        when(productRepository.existsByBusinessIdAndSkuAndArchivedFalse("biz-1", "SRV-WEB-01")).thenReturn(true);

        assertThrows(BadRequestException.class, () ->
                productService.createProduct("biz-1", "user-1", request));
        verify(productRepository, never()).save(any());
    }
}
