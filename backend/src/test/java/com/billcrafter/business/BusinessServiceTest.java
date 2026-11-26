package com.billcrafter.business;

import com.billcrafter.business.dto.CreateBusinessRequest;
import com.billcrafter.exception.ResourceNotFoundException;
import com.billcrafter.exception.UnauthorizedException;
import com.billcrafter.user.User;
import com.billcrafter.user.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BusinessServiceTest {

    @Mock
    private BusinessProfileRepository businessRepository;

    @Mock
    private BusinessSettingsRepository settingsRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private BusinessService businessService;

    private User owner;
    private BusinessProfile business;

    @BeforeEach
    void setUp() {
        owner = User.builder()
                .fullName("Alice Architect")
                .email("alice@example.com")
                .passwordHash("hashed")
                .build();
        owner.setId("user-1");

        business = BusinessProfile.builder()
                .user(owner)
                .businessName("Acme Studio")
                .ownerName("Alice")
                .email("contact@acme.com")
                .phone("+919876543210")
                .addressLine1("123 Tech Park")
                .city("Bengaluru")
                .state("Karnataka")
                .postalCode("560001")
                .country("India")
                .archived(false)
                .build();
        business.setId("biz-1");
    }

    @Test
    void createBusiness_Success() {
        CreateBusinessRequest request = CreateBusinessRequest.builder()
                .businessName("Acme Studio")
                .ownerName("Alice")
                .businessType("INDIVIDUAL")
                .email("contact@acme.com")
                .phone("+919876543210")
                .addressLine1("123 Tech Park")
                .city("Bengaluru")
                .state("Karnataka")
                .postalCode("560001")
                .country("India")
                .currency("INR")
                .currencySymbol("₹")
                .build();

        when(userRepository.findById("user-1")).thenReturn(Optional.of(owner));
        when(businessRepository.save(any(BusinessProfile.class))).thenAnswer(i -> {
            BusinessProfile b = i.getArgument(0);
            b.setId("biz-1");
            return b;
        });

        var response = businessService.createBusiness("user-1", request);

        assertNotNull(response);
        assertEquals("Acme Studio", response.getBusinessName());
        assertEquals("INR", response.getSettings().getCurrency());
        verify(businessRepository).save(any(BusinessProfile.class));
    }

    @Test
    void getVerifiedBusiness_DeniesAccessToNonOwner() {
        User otherUser = User.builder().build();
        otherUser.setId("user-intruder");

        when(businessRepository.findById("biz-1")).thenReturn(Optional.of(business));

        assertThrows(UnauthorizedException.class, () ->
                businessService.getVerifiedBusiness("biz-1", "user-intruder"));
    }

    @Test
    void getVerifiedBusiness_ThrowsWhenNotFound() {
        when(businessRepository.findById("biz-nonexistent")).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () ->
                businessService.getVerifiedBusiness("biz-nonexistent", "user-1"));
    }
}
