package com.billcrafter.customer;

import com.billcrafter.common.ApiResponse;
import com.billcrafter.common.PagedResponse;
import com.billcrafter.customer.dto.CustomerRequest;
import com.billcrafter.customer.dto.CustomerResponse;
import com.billcrafter.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/businesses/{businessId}/customers")
@RequiredArgsConstructor
@Tag(name = "Customer Management", description = "Endpoints for managing business customers, contacts, and billing profiles")
public class CustomerController {

    private final CustomerService customerService;

    @PostMapping
    @Operation(summary = "Create a new customer for a business")
    public ResponseEntity<ApiResponse<CustomerResponse>> createCustomer(
            @PathVariable String businessId,
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody CustomerRequest request) {
        CustomerResponse response = customerService.createCustomer(businessId, principal.getId(), request);
        return new ResponseEntity<>(ApiResponse.success(response, "Customer created successfully"), HttpStatus.CREATED);
    }

    @GetMapping
    @Operation(summary = "Search, filter, and paginate customers belonging to a business")
    public ResponseEntity<ApiResponse<PagedResponse<CustomerResponse>>> getCustomers(
            @PathVariable String businessId,
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "15") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        PagedResponse<CustomerResponse> response = customerService.getCustomers(
                businessId, principal.getId(), search, page, size, sortBy, sortDir);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/{customerId}")
    @Operation(summary = "Get specific customer details")
    public ResponseEntity<ApiResponse<CustomerResponse>> getCustomerById(
            @PathVariable String businessId,
            @PathVariable String customerId,
            @AuthenticationPrincipal UserPrincipal principal) {
        CustomerResponse response = customerService.getCustomerById(businessId, customerId, principal.getId());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/{customerId}")
    @Operation(summary = "Update customer details")
    public ResponseEntity<ApiResponse<CustomerResponse>> updateCustomer(
            @PathVariable String businessId,
            @PathVariable String customerId,
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody CustomerRequest request) {
        CustomerResponse response = customerService.updateCustomer(businessId, customerId, principal.getId(), request);
        return ResponseEntity.ok(ApiResponse.success(response, "Customer updated successfully"));
    }

    @DeleteMapping("/{customerId}")
    @Operation(summary = "Archive (soft delete) a customer")
    public ResponseEntity<ApiResponse<Void>> deleteCustomer(
            @PathVariable String businessId,
            @PathVariable String customerId,
            @AuthenticationPrincipal UserPrincipal principal) {
        customerService.archiveCustomer(businessId, customerId, principal.getId());
        return ResponseEntity.ok(ApiResponse.success(null, "Customer archived successfully"));
    }
}
