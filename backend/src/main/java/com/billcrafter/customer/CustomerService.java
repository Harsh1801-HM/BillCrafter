package com.billcrafter.customer;

import com.billcrafter.business.BusinessProfile;
import com.billcrafter.business.BusinessService;
import com.billcrafter.common.PagedResponse;
import com.billcrafter.customer.dto.CustomerRequest;
import com.billcrafter.customer.dto.CustomerResponse;
import com.billcrafter.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final BusinessService businessService;

    @Transactional
    public CustomerResponse createCustomer(String businessId, String userId, CustomerRequest request) {
        BusinessProfile business = businessService.getVerifiedBusiness(businessId, userId);

        Customer customer = Customer.builder()
                .business(business)
                .name(request.getName().trim())
                .email(request.getEmail() != null ? request.getEmail().trim().toLowerCase() : null)
                .phone(request.getPhone() != null ? request.getPhone().trim() : null)
                .gstin(request.getGstin() != null ? request.getGstin().trim() : null)
                .stateCode(request.getStateCode() != null ? request.getStateCode().trim() : null)
                .addressLine1(request.getAddressLine1() != null ? request.getAddressLine1().trim() : null)
                .addressLine2(request.getAddressLine2())
                .city(request.getCity() != null ? request.getCity().trim() : null)
                .state(request.getState() != null ? request.getState().trim() : null)
                .postalCode(request.getPostalCode() != null ? request.getPostalCode().trim() : null)
                .country(request.getCountry() != null ? request.getCountry().trim() : "India")
                .notes(request.getNotes())
                .archived(false)
                .build();

        customer = customerRepository.save(customer);
        return mapToResponse(customer);
    }

    @Transactional(readOnly = true)
    public PagedResponse<CustomerResponse> getCustomers(
            String businessId, String userId, String search, int page, int size, String sortBy, String sortDir) {
        businessService.getVerifiedBusiness(businessId, userId);

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        String searchQuery = (search != null && !search.isBlank()) ? search.trim() : null;
        Page<Customer> customersPage = customerRepository.searchCustomers(businessId, searchQuery, pageable);

        List<CustomerResponse> content = customersPage.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return PagedResponse.<CustomerResponse>builder()
                .content(content)
                .pageNumber(customersPage.getNumber())
                .pageSize(customersPage.getSize())
                .totalElements(customersPage.getTotalElements())
                .totalPages(customersPage.getTotalPages())
                .isLast(customersPage.isLast())
                .build();
    }

    @Transactional(readOnly = true)
    public CustomerResponse getCustomerById(String businessId, String customerId, String userId) {
        businessService.getVerifiedBusiness(businessId, userId);
        Customer customer = customerRepository.findByIdAndBusinessId(customerId, businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "id", customerId));
        return mapToResponse(customer);
    }

    @Transactional
    public CustomerResponse updateCustomer(
            String businessId, String customerId, String userId, CustomerRequest request) {
        businessService.getVerifiedBusiness(businessId, userId);

        Customer customer = customerRepository.findByIdAndBusinessId(customerId, businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "id", customerId));

        customer.setName(request.getName().trim());
        customer.setEmail(request.getEmail() != null ? request.getEmail().trim().toLowerCase() : null);
        customer.setPhone(request.getPhone() != null ? request.getPhone().trim() : null);
        customer.setGstin(request.getGstin() != null ? request.getGstin().trim() : null);
        customer.setStateCode(request.getStateCode() != null ? request.getStateCode().trim() : null);
        customer.setAddressLine1(request.getAddressLine1() != null ? request.getAddressLine1().trim() : null);
        customer.setAddressLine2(request.getAddressLine2());
        customer.setCity(request.getCity() != null ? request.getCity().trim() : null);
        customer.setState(request.getState() != null ? request.getState().trim() : null);
        customer.setPostalCode(request.getPostalCode() != null ? request.getPostalCode().trim() : null);
        if (request.getCountry() != null) customer.setCountry(request.getCountry().trim());
        customer.setNotes(request.getNotes());

        customer = customerRepository.save(customer);
        return mapToResponse(customer);
    }

    @Transactional
    public void archiveCustomer(String businessId, String customerId, String userId) {
        businessService.getVerifiedBusiness(businessId, userId);
        Customer customer = customerRepository.findByIdAndBusinessId(customerId, businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "id", customerId));

        customer.setArchived(true);
        customerRepository.save(customer);
    }

    public CustomerResponse mapToResponse(Customer customer) {
        return CustomerResponse.builder()
                .id(customer.getId())
                .businessId(customer.getBusiness().getId())
                .name(customer.getName())
                .email(customer.getEmail())
                .phone(customer.getPhone())
                .gstin(customer.getGstin())
                .stateCode(customer.getStateCode())
                .addressLine1(customer.getAddressLine1())
                .addressLine2(customer.getAddressLine2())
                .city(customer.getCity())
                .state(customer.getState())
                .postalCode(customer.getPostalCode())
                .country(customer.getCountry())
                .notes(customer.getNotes())
                .createdAt(customer.getCreatedAt())
                .updatedAt(customer.getUpdatedAt())
                .build();
    }
}
