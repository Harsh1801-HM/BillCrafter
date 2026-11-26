package com.billcrafter.product;

import com.billcrafter.business.BusinessProfile;
import com.billcrafter.business.BusinessService;
import com.billcrafter.common.PagedResponse;
import com.billcrafter.exception.BadRequestException;
import com.billcrafter.exception.ResourceNotFoundException;
import com.billcrafter.product.dto.ProductRequest;
import com.billcrafter.product.dto.ProductResponse;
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
public class ProductService {

    private final ProductRepository productRepository;
    private final BusinessService businessService;

    @Transactional
    public ProductResponse createProduct(String businessId, String userId, ProductRequest request) {
        BusinessProfile business = businessService.getVerifiedBusiness(businessId, userId);

        String cleanSku = request.getSku().trim().toUpperCase();
        if (productRepository.existsByBusinessIdAndSkuAndArchivedFalse(businessId, cleanSku)) {
            throw new BadRequestException("A product with SKU '" + cleanSku + "' already exists in this business");
        }

        Product product = Product.builder()
                .business(business)
                .name(request.getName().trim())
                .sku(cleanSku)
                .description(request.getDescription())
                .hsnSac(request.getHsnSac() != null ? request.getHsnSac().trim() : null)
                .unit(request.getUnit() != null ? request.getUnit().trim() : "PCS")
                .sellingPrice(request.getSellingPrice())
                .taxRate(request.getTaxRate())
                .stockQuantity(request.getStockQuantity())
                .archived(false)
                .build();

        product = productRepository.save(product);
        return mapToResponse(product);
    }

    @Transactional(readOnly = true)
    public PagedResponse<ProductResponse> getProducts(
            String businessId, String userId, String search, int page, int size, String sortBy, String sortDir) {
        businessService.getVerifiedBusiness(businessId, userId);

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        String searchQuery = (search != null && !search.isBlank()) ? search.trim() : null;
        Page<Product> productPage = productRepository.searchProducts(businessId, searchQuery, pageable);

        List<ProductResponse> content = productPage.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return PagedResponse.<ProductResponse>builder()
                .content(content)
                .pageNumber(productPage.getNumber())
                .pageSize(productPage.getSize())
                .totalElements(productPage.getTotalElements())
                .totalPages(productPage.getTotalPages())
                .isLast(productPage.isLast())
                .build();
    }

    @Transactional(readOnly = true)
    public ProductResponse getProductById(String businessId, String productId, String userId) {
        businessService.getVerifiedBusiness(businessId, userId);
        Product product = productRepository.findByIdAndBusinessId(productId, businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", productId));
        return mapToResponse(product);
    }

    @Transactional
    public ProductResponse updateProduct(
            String businessId, String productId, String userId, ProductRequest request) {
        businessService.getVerifiedBusiness(businessId, userId);

        Product product = productRepository.findByIdAndBusinessId(productId, businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", productId));

        String cleanSku = request.getSku().trim().toUpperCase();
        if (productRepository.existsByBusinessIdAndSkuAndIdNotAndArchivedFalse(businessId, cleanSku, productId)) {
            throw new BadRequestException("Another product with SKU '" + cleanSku + "' already exists in this business");
        }

        product.setName(request.getName().trim());
        product.setSku(cleanSku);
        product.setDescription(request.getDescription());
        product.setHsnSac(request.getHsnSac() != null ? request.getHsnSac().trim() : null);
        product.setUnit(request.getUnit() != null ? request.getUnit().trim() : "PCS");
        product.setSellingPrice(request.getSellingPrice());
        product.setTaxRate(request.getTaxRate());
        product.setStockQuantity(request.getStockQuantity());

        product = productRepository.save(product);
        return mapToResponse(product);
    }

    @Transactional
    public void archiveProduct(String businessId, String productId, String userId) {
        businessService.getVerifiedBusiness(businessId, userId);
        Product product = productRepository.findByIdAndBusinessId(productId, businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", productId));

        product.setArchived(true);
        productRepository.save(product);
    }

    public ProductResponse mapToResponse(Product product) {
        return ProductResponse.builder()
                .id(product.getId())
                .businessId(product.getBusiness().getId())
                .name(product.getName())
                .sku(product.getSku())
                .description(product.getDescription())
                .hsnSac(product.getHsnSac())
                .unit(product.getUnit())
                .sellingPrice(product.getSellingPrice())
                .taxRate(product.getTaxRate())
                .stockQuantity(product.getStockQuantity())
                .createdAt(product.getCreatedAt())
                .updatedAt(product.getUpdatedAt())
                .build();
    }
}
