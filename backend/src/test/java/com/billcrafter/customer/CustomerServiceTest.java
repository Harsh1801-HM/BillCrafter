package com.billcrafter.customer;

import com.billcrafter.business.BusinessProfile;
import com.billcrafter.business.BusinessService;
import com.billcrafter.customer.dto.CustomerRequest;
import com.billcrafter.user.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CustomerServiceTest {

    @Mock
    private CustomerRepository customerRepository;

    @Mock
    private BusinessService businessService;

    @InjectMocks
    private CustomerService customerService;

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
    void createCustomer_Success() {
        CustomerRequest request = CustomerRequest.builder()
                .name("Global Corp")
                .email("procurement@global.com")
                .phone("+919999988888")
                .gstin("29ABCDE1234F1Z5")
                .city("Bengaluru")
                .state("Karnataka")
                .build();

        when(businessService.getVerifiedBusiness("biz-1", "user-1")).thenReturn(business);
        when(customerRepository.save(any(Customer.class))).thenAnswer(i -> {
            Customer c = i.getArgument(0);
            c.setId("cust-1");
            return c;
        });

        var response = customerService.createCustomer("biz-1", "user-1", request);

        assertNotNull(response);
        assertEquals("Global Corp", response.getName());
        assertEquals("biz-1", response.getBusinessId());
        verify(customerRepository).save(any(Customer.class));
    }
}
