package com.billcrafter.business;

import com.billcrafter.business.dto.*;
import com.billcrafter.exception.ResourceNotFoundException;
import com.billcrafter.exception.UnauthorizedException;
import com.billcrafter.user.User;
import com.billcrafter.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BusinessService {

    private final BusinessProfileRepository businessRepository;
    private final BusinessSettingsRepository settingsRepository;
    private final UserRepository userRepository;

    @Transactional
    public BusinessResponse createBusiness(String userId, CreateBusinessRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        BusinessProfile business = BusinessProfile.builder()
                .user(user)
                .businessName(request.getBusinessName().trim())
                .ownerName(request.getOwnerName().trim())
                .businessType(request.getBusinessType())
                .email(request.getEmail().trim().toLowerCase())
                .phone(request.getPhone().trim())
                .logoUrl(request.getLogoUrl())
                .gstin(request.getGstin() != null ? request.getGstin().trim() : null)
                .website(request.getWebsite() != null ? request.getWebsite().trim() : null)
                .addressLine1(request.getAddressLine1().trim())
                .addressLine2(request.getAddressLine2())
                .city(request.getCity().trim())
                .state(request.getState().trim())
                .postalCode(request.getPostalCode().trim())
                .country(request.getCountry() != null ? request.getCountry().trim() : "India")
                .archived(false)
                .build();

        BusinessSettings settings = BusinessSettings.builder()
                .businessProfile(business)
                .currency(request.getCurrency() != null ? request.getCurrency() : "INR")
                .currencySymbol(request.getCurrencySymbol() != null ? request.getCurrencySymbol() : "₹")
                .invoicePrefix("INV-")
                .nextInvoiceNumber(1)
                .defaultPaymentTermsDays(15)
                .taxLabel("GST")
                .build();

        business.setSettings(settings);
        business = businessRepository.save(business);

        return mapToResponse(business);
    }

    @Transactional(readOnly = true)
    public List<BusinessResponse> getUserBusinesses(String userId) {
        return businessRepository.findByUserIdAndArchivedFalseOrderByCreatedAtDesc(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public BusinessResponse getBusinessById(String businessId, String userId) {
        BusinessProfile business = getVerifiedBusiness(businessId, userId);
        return mapToResponse(business);
    }

    @Transactional
    public BusinessResponse updateBusiness(String businessId, String userId, UpdateBusinessRequest request) {
        BusinessProfile business = getVerifiedBusiness(businessId, userId);

        business.setBusinessName(request.getBusinessName().trim());
        business.setOwnerName(request.getOwnerName().trim());
        if (request.getBusinessType() != null) {
            business.setBusinessType(request.getBusinessType());
        }
        business.setEmail(request.getEmail().trim().toLowerCase());
        business.setPhone(request.getPhone().trim());
        business.setLogoUrl(request.getLogoUrl());
        business.setGstin(request.getGstin() != null ? request.getGstin().trim() : null);
        business.setWebsite(request.getWebsite() != null ? request.getWebsite().trim() : null);

        if (request.getAddressLine1() != null) business.setAddressLine1(request.getAddressLine1().trim());
        if (request.getAddressLine2() != null) business.setAddressLine2(request.getAddressLine2());
        if (request.getCity() != null) business.setCity(request.getCity().trim());
        if (request.getState() != null) business.setState(request.getState().trim());
        if (request.getPostalCode() != null) business.setPostalCode(request.getPostalCode().trim());
        if (request.getCountry() != null) business.setCountry(request.getCountry().trim());

        business = businessRepository.save(business);
        return mapToResponse(business);
    }

    @Transactional
    public void archiveBusiness(String businessId, String userId) {
        BusinessProfile business = getVerifiedBusiness(businessId, userId);
        business.setArchived(true);
        businessRepository.save(business);
    }

    @Transactional
    public BusinessSettingsDTO updateSettings(String businessId, String userId, BusinessSettingsDTO dto) {
        BusinessProfile business = getVerifiedBusiness(businessId, userId);
        BusinessSettings settings = business.getSettings();
        if (settings == null) {
            settings = BusinessSettings.builder()
                    .businessProfile(business)
                    .build();
        }

        settings.setCurrency(dto.getCurrency());
        settings.setCurrencySymbol(dto.getCurrencySymbol());
        if (dto.getInvoicePrefix() != null) settings.setInvoicePrefix(dto.getInvoicePrefix());
        if (dto.getNextInvoiceNumber() > 0) settings.setNextInvoiceNumber(dto.getNextInvoiceNumber());
        if (dto.getDefaultPaymentTermsDays() > 0) settings.setDefaultPaymentTermsDays(dto.getDefaultPaymentTermsDays());
        if (dto.getTaxLabel() != null) settings.setTaxLabel(dto.getTaxLabel());
        if (dto.getTermsAndConditions() != null) settings.setTermsAndConditions(dto.getTermsAndConditions());
        if (dto.getNotes() != null) settings.setNotes(dto.getNotes());

        settings = settingsRepository.save(settings);
        return mapToSettingsDTO(settings);
    }

    public BusinessProfile getVerifiedBusiness(String businessId, String userId) {
        BusinessProfile business = businessRepository.findById(businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", businessId));

        if (!business.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You do not have access to this business profile");
        }

        if (business.isArchived()) {
            throw new ResourceNotFoundException("Business is archived");
        }

        return business;
    }

    public BusinessResponse mapToResponse(BusinessProfile business) {
        return BusinessResponse.builder()
                .id(business.getId())
                .businessName(business.getBusinessName())
                .ownerName(business.getOwnerName())
                .businessType(business.getBusinessType())
                .email(business.getEmail())
                .phone(business.getPhone())
                .logoUrl(business.getLogoUrl())
                .gstin(business.getGstin())
                .website(business.getWebsite())
                .addressLine1(business.getAddressLine1())
                .addressLine2(business.getAddressLine2())
                .city(business.getCity())
                .state(business.getState())
                .postalCode(business.getPostalCode())
                .country(business.getCountry())
                .settings(business.getSettings() != null ? mapToSettingsDTO(business.getSettings()) : null)
                .createdAt(business.getCreatedAt())
                .build();
    }

    public BusinessSettingsDTO mapToSettingsDTO(BusinessSettings settings) {
        return BusinessSettingsDTO.builder()
                .currency(settings.getCurrency())
                .currencySymbol(settings.getCurrencySymbol())
                .invoicePrefix(settings.getInvoicePrefix())
                .nextInvoiceNumber(settings.getNextInvoiceNumber())
                .defaultPaymentTermsDays(settings.getDefaultPaymentTermsDays())
                .taxLabel(settings.getTaxLabel())
                .termsAndConditions(settings.getTermsAndConditions())
                .notes(settings.getNotes())
                .build();
    }
}
