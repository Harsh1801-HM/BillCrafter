package com.billcrafter.product;

import com.billcrafter.common.ApiResponse;
import com.billcrafter.common.PagedResponse;
import com.billcrafter.product.dto.ProductRequest;
import com.billcrafter.product.dto.ProductResponse;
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
@RequestMapping("/api/v1/businesses/{businessId}/products")
@RequiredArgsConstructor
@Tag(name = "Product Management", description = "Endpoints for managing products, catalog items, and services")
public class ProductController {

    private final ProductService productService;

    @PostMapping
    @Operation(summary = "Create a new product or service for a business")
    public ResponseEntity<ApiResponse<ProductResponse>> createProduct(
            @PathVariable String businessId,
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody ProductRequest request) {
        ProductResponse response = productService.createProduct(businessId, principal.getId(), request);
        return new ResponseEntity<>(ApiResponse.success(response, "Product created successfully"), HttpStatus.CREATED);
    }

    @GetMapping
    @Operation(summary = "Search, filter, and paginate products belonging to a business")
    public ResponseEntity<ApiResponse<PagedResponse<ProductResponse>>> getProducts(
            @PathVariable String businessId,
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "15") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        PagedResponse<ProductResponse> response = productService.getProducts(
                businessId, principal.getId(), search, page, size, sortBy, sortDir);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/{productId}")
    @Operation(summary = "Get specific product details")
    public ResponseEntity<ApiResponse<ProductResponse>> getProductById(
            @PathVariable String businessId,
            @PathVariable String productId,
            @AuthenticationPrincipal UserPrincipal principal) {
        ProductResponse response = productService.getProductById(businessId, productId, principal.getId());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/{productId}")
    @Operation(summary = "Update product details")
    public ResponseEntity<ApiResponse<ProductResponse>> updateProduct(
            @PathVariable String businessId,
            @PathVariable String productId,
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody ProductRequest request) {
        ProductResponse response = productService.updateProduct(businessId, productId, principal.getId(), request);
        return ResponseEntity.ok(ApiResponse.success(response, "Product updated successfully"));
    }

    @DeleteMapping("/{productId}")
    @Operation(summary = "Archive (soft delete) a product")
    public ResponseEntity<ApiResponse<Void>> deleteProduct(
            @PathVariable String businessId,
            @PathVariable String productId,
            @AuthenticationPrincipal UserPrincipal principal) {
        productService.archiveProduct(businessId, productId, principal.getId());
        return ResponseEntity.ok(ApiResponse.success(null, "Product archived successfully"));
    }
}
