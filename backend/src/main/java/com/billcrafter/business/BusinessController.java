package com.billcrafter.business;

import com.billcrafter.business.dto.*;
import com.billcrafter.common.ApiResponse;
import com.billcrafter.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/businesses")
@RequiredArgsConstructor
@Tag(name = "Business Profiles", description = "Endpoints for managing business entities, tenant settings, and configurations")
public class BusinessController {

    private final BusinessService businessService;

    @PostMapping
    @Operation(summary = "Create a new business profile")
    public ResponseEntity<ApiResponse<BusinessResponse>> createBusiness(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody CreateBusinessRequest request) {
        BusinessResponse response = businessService.createBusiness(principal.getId(), request);
        return new ResponseEntity<>(ApiResponse.success(response, "Business created successfully"), HttpStatus.CREATED);
    }

    @GetMapping
    @Operation(summary = "List all active businesses owned by the current user")
    public ResponseEntity<ApiResponse<List<BusinessResponse>>> getUserBusinesses(
            @AuthenticationPrincipal UserPrincipal principal) {
        List<BusinessResponse> list = businessService.getUserBusinesses(principal.getId());
        return ResponseEntity.ok(ApiResponse.success(list));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get business profile details by ID")
    public ResponseEntity<ApiResponse<BusinessResponse>> getBusinessById(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String id) {
        BusinessResponse response = businessService.getBusinessById(id, principal.getId());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update business profile details")
    public ResponseEntity<ApiResponse<BusinessResponse>> updateBusiness(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String id,
            @Valid @RequestBody UpdateBusinessRequest request) {
        BusinessResponse response = businessService.updateBusiness(id, principal.getId(), request);
        return ResponseEntity.ok(ApiResponse.success(response, "Business updated successfully"));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Archive business profile")
    public ResponseEntity<ApiResponse<Void>> deleteBusiness(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String id) {
        businessService.archiveBusiness(id, principal.getId());
        return ResponseEntity.ok(ApiResponse.success(null, "Business archived successfully"));
    }

    @PutMapping("/{id}/settings")
    @Operation(summary = "Update business invoice & currency settings")
    public ResponseEntity<ApiResponse<BusinessSettingsDTO>> updateSettings(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String id,
            @Valid @RequestBody BusinessSettingsDTO dto) {
        BusinessSettingsDTO response = businessService.updateSettings(id, principal.getId(), dto);
        return ResponseEntity.ok(ApiResponse.success(response, "Business settings updated successfully"));
    }
}
